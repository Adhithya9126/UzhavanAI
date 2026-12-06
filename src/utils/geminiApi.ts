import type { FarmerContext } from '../types';

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
  error?: {
    message?: string;
  };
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

export class GeminiAPI {
  private readonly apiKey: string;
  private readonly baseUrl = 'https://generativelanguage.googleapis.com/v1beta';
  private readonly maxRetries = 3;
  private readonly retryDelay = 1000;
  private readonly model = import.meta.env.VITE_GEMINI_MODEL || 'gemini-2.5-flash';

  constructor(apiKey: string) {
    if (!GeminiAPI.isValidAPIKey(apiKey)) {
      throw new Error('A valid Gemini API key is required.');
    }

    this.apiKey = apiKey.trim();
  }

  async generateContent(prompt: string, context?: FarmerContext): Promise<string> {
    if (!prompt.trim()) {
      throw new Error('Prompt cannot be empty.');
    }

    let lastError: Error = new Error('The Gemini request failed.');

    for (let attempt = 1; attempt <= this.maxRetries; attempt += 1) {
      try {
        const response = await this.makeApiCall(prompt, context);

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
        const generatedText = data.candidates?.[0]?.content?.parts
          ?.map((part) => part.text ?? '')
          .join('')
          .trim();

        if (!generatedText) {
          throw new Error('Gemini returned an empty response.');
        }

        return generatedText;
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));
        if (error instanceof GeminiApiError && !error.retryable) {
          throw error;
        }

        if (attempt < this.maxRetries) {
          await this.delay(this.retryDelay * attempt);
        }
      }
    }

    throw lastError;
  }

  private async makeApiCall(prompt: string, context?: FarmerContext): Promise<Response> {
    return fetch(
      `${this.baseUrl}/models/${this.model}:generateContent?key=${encodeURIComponent(this.apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: this.buildContextualPrompt(prompt, context) }],
          }],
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

  private buildContextualPrompt(userQuery: string, context?: FarmerContext): string {
    let contextualPrompt = `You are AgriSmart's farming assistant.

Guidelines:
- Give practical, clearly explained advice and identify uncertainty.
- Consider local conditions and resource constraints when the farmer provides them.
- Do not present estimates as guaranteed outcomes or replace local agricultural expertise.
- Include timing, budget-friendly options, and relevant safety risks when useful.`;

    if (context) {
      contextualPrompt += '\n\nFARMER-PROVIDED CONTEXT:';
      if (context.landSize) contextualPrompt += `\n- Farm size: ${context.landSize} ${context.landUnit ?? ''}`;
      if (context.location) contextualPrompt += `\n- Location: ${context.location}`;
      if (context.soilType) contextualPrompt += `\n- Soil type: ${context.soilType}`;
      if (context.climateZone) contextualPrompt += `\n- Climate: ${context.climateZone}`;
      if (context.budgetRange) contextualPrompt += `\n- Budget: ${context.budgetRange}`;
      if (context.currentCrops) contextualPrompt += `\n- Current crops: ${context.currentCrops}`;
      if (context.season) contextualPrompt += `\n- Season: ${context.season}`;
    }

    return `${contextualPrompt}\n\nFARMER'S QUESTION: ${userQuery}`;
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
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
