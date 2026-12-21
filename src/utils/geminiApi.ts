import type { ChatMessage, FarmerContext } from '../types';
import { sanitizeFarmerContext } from './farmerContext';

interface GeminiResponse {
  candidates?: Array<{
    finishReason?: string;
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
  error?: {
    message?: string;
  };
}

interface GeminiContentTurn {
  role: 'user' | 'model';
  parts: Array<{ text: string }>;
}

export interface GenerateContentOptions {
  history?: ChatMessage[];
  signal?: AbortSignal;
}

class GeminiApiError extends Error {
  constructor(
    message: string,
    readonly retryable: boolean,
  ) {
    super(message);
    this.name = 'GeminiApiError';
  }
}

const isAbortError = (error: unknown): boolean =>
  error instanceof Error && error.name === 'AbortError';

const createAbortError = (): Error => {
  const error = new Error('The Gemini request was cancelled.');
  error.name = 'AbortError';
  return error;
};

export class GeminiAPI {
  private readonly apiKey: string;
  private readonly baseUrl = 'https://generativelanguage.googleapis.com/v1beta';
  private readonly maxRetries = 3;
  private readonly retryDelay = 1000;
  private readonly model = import.meta.env.VITE_GEMINI_MODEL?.trim() || 'gemini-2.5-flash';

  constructor(apiKey: string) {
    if (!GeminiAPI.isValidAPIKey(apiKey)) {
      throw new Error('A valid Gemini API key is required.');
    }

    this.apiKey = apiKey.trim();
  }

  async generateContent(
    prompt: string,
    context?: FarmerContext,
    options?: GenerateContentOptions,
  ): Promise<string> {
    if (!prompt.trim()) {
      throw new Error('Prompt cannot be empty.');
    }

    const { history, signal } = options ?? {};
    if (signal?.aborted) {
      throw createAbortError();
    }

    let lastError: Error = new Error('The Gemini request failed.');

    for (let attempt = 1; attempt <= this.maxRetries; attempt += 1) {
      try {
        const response = await this.makeApiCall(prompt, context, history, signal);

        if (!response.ok) {
          let message = response.statusText || 'The Gemini API request failed.';
          try {
            const errorData = (await response.json()) as GeminiResponse;
            message = errorData.error?.message || message;
          } catch {
            // Keep the HTTP status message when the server does not return JSON.
          }

          throw new GeminiApiError(
            `Gemini API error (${response.status}): ${message}`,
            response.status === 429 || response.status >= 500,
          );
        }

        const data = (await response.json()) as GeminiResponse;
        const candidate = data.candidates?.[0];
        const generatedText = candidate?.content?.parts
          ?.map((part) => part.text ?? '')
          .join('')
          .trim();

        if (!generatedText) {
          if (candidate?.finishReason === 'SAFETY' || candidate?.finishReason === 'RECITATION') {
            throw new GeminiApiError(
              `Gemini filtered this response (${candidate.finishReason.toLowerCase()}). Try rephrasing your question.`,
              false,
            );
          }

          throw new GeminiApiError('Gemini returned an empty response.', false);
        }

        return generatedText;
      } catch (error) {
        if (isAbortError(error) || signal?.aborted) {
          throw isAbortError(error) ? error : createAbortError();
        }

        lastError = error instanceof Error ? error : new Error(String(error));
        if (error instanceof GeminiApiError && !error.retryable) {
          throw error;
        }

        if (attempt < this.maxRetries) {
          await this.delay(this.retryDelay * attempt, signal);
        }
      }
    }

    throw lastError;
  }

  private async makeApiCall(
    prompt: string,
    context?: FarmerContext,
    history?: ChatMessage[],
    signal?: AbortSignal,
  ): Promise<Response> {
    return fetch(
      `${this.baseUrl}/models/${this.model}:generateContent?key=${encodeURIComponent(this.apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal,
        body: JSON.stringify({
          contents: this.buildContents(prompt, context, history),
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
          safetySettings: [
            { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
            { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          ],
        }),
      },
    );
  }

  private buildContents(
    prompt: string,
    context?: FarmerContext,
    history?: ChatMessage[],
  ): GeminiContentTurn[] {
    const historyTurns: GeminiContentTurn[] = (history ?? [])
      .filter((message) => message.content.trim().length > 0)
      .slice(-10)
      .map((message) => ({
        role: message.sender === 'user' ? 'user' : 'model',
        parts: [{ text: message.content.trim() }],
      }));

    // Gemini expects conversation turns to begin with a user message.
    while (historyTurns.length > 0 && historyTurns[0].role !== 'user') {
      historyTurns.shift();
    }

    return [
      ...historyTurns,
      {
        role: 'user',
        parts: [{ text: this.buildContextualPrompt(prompt, context) }],
      },
    ];
  }

  private buildContextualPrompt(userQuery: string, context?: FarmerContext): string {
    let contextualPrompt = `You are AgriSmart's farming assistant.

Guidelines:
- Give practical, clearly explained advice and identify uncertainty.
- Consider local conditions and resource constraints when the farmer provides them.
- Do not present estimates as guaranteed outcomes or replace local agricultural expertise.
- Include timing, budget-friendly options, and relevant safety risks when useful.`;

    const sanitizedContext = context ? sanitizeFarmerContext(context) : null;
    if (sanitizedContext && Object.keys(sanitizedContext).length > 0) {
      contextualPrompt += '\n\nFARMER-PROVIDED CONTEXT:';
      if (sanitizedContext.landSize !== undefined) {
        const unitSuffix = sanitizedContext.landUnit ? ` ${sanitizedContext.landUnit}` : '';
        contextualPrompt += `\n- Farm size: ${sanitizedContext.landSize}${unitSuffix}`;
      }
      if (sanitizedContext.location) contextualPrompt += `\n- Location: ${sanitizedContext.location}`;
      if (sanitizedContext.soilType) contextualPrompt += `\n- Soil type: ${sanitizedContext.soilType}`;
      if (sanitizedContext.climateZone) contextualPrompt += `\n- Climate: ${sanitizedContext.climateZone}`;
      if (sanitizedContext.budgetRange !== undefined) {
        contextualPrompt += `\n- Budget: $${sanitizedContext.budgetRange}`;
      }
      if (sanitizedContext.currentCrops) {
        contextualPrompt += `\n- Current crops: ${sanitizedContext.currentCrops}`;
      }
      if (sanitizedContext.season) contextualPrompt += `\n- Season: ${sanitizedContext.season}`;
    }

    return `${contextualPrompt}\n\nFARMER'S QUESTION: ${userQuery.trim()}`;
  }

  private delay(ms: number, signal?: AbortSignal): Promise<void> {
    if (!signal) {
      return new Promise((resolve) => setTimeout(resolve, ms));
    }

    if (signal.aborted) {
      return Promise.reject(createAbortError());
    }

    return new Promise((resolve, reject) => {
      const onAbort = () => {
        clearTimeout(timer);
        reject(createAbortError());
      };
      const timer = setTimeout(() => {
        signal.removeEventListener('abort', onAbort);
        resolve();
      }, ms);

      signal.addEventListener('abort', onAbort, { once: true });
    });
  }

  static isValidAPIKey(apiKey: string): boolean {
    const trimmedKey = apiKey.trim();
    return trimmedKey.length > 10 && trimmedKey.startsWith('AIzaSy');
  }
}

export class APIKeyManager {
  private static readonly storageKey = 'agrismart_api_key';

  static saveAPIKey(apiKey: string): void {
    if (!GeminiAPI.isValidAPIKey(apiKey)) {
      throw new Error('A valid Gemini API key is required.');
    }

    sessionStorage.setItem(this.storageKey, apiKey.trim());
  }

  static getAPIKey(): string | null {
    return sessionStorage.getItem(this.storageKey);
  }

  static clearAPIKey(): void {
    sessionStorage.removeItem(this.storageKey);
  }

  static hasValidAPIKey(): boolean {
    const apiKey = this.getAPIKey();
    return apiKey !== null && GeminiAPI.isValidAPIKey(apiKey);
  }
}
