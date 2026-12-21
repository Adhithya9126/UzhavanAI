import { afterEach, describe, expect, it, vi } from 'vitest';
import { GeminiAPI } from './geminiApi';
import type { ChatMessage } from '../types';

const testApiKey = 'AIzaSyNotARealGeminiKey123456';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('GeminiAPI', () => {
  it('returns generated text and sends the farmer question', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify({
        candidates: [{ content: { parts: [{ text: 'Plant after the last frost.' }] } }],
      })),
    );
    vi.stubGlobal('fetch', fetchMock);

    const response = await new GeminiAPI(testApiKey).generateContent('When should I plant?');
    const [, requestInit] = fetchMock.mock.calls[0];
    const requestBody = JSON.parse(String(requestInit?.body)) as {
      contents: Array<{ parts: Array<{ text: string }> }>;
    };

    expect(response).toBe('Plant after the last frost.');
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(requestBody.contents[0].parts[0].text).toContain('When should I plant?');
  });

  it('includes farmer context and prior user/model history turns', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify({
        candidates: [{ content: { parts: [{ text: 'Consider rotating with chickpeas.' }] } }],
      })),
    );
    vi.stubGlobal('fetch', fetchMock);

    const history: ChatMessage[] = [
      { id: '1', content: 'Welcome message', sender: 'ai', timestamp: new Date() },
      { id: '2', content: 'I planted rice last summer.', sender: 'user', timestamp: new Date() },
      { id: '3', content: 'Good choice for clay soil.', sender: 'ai', timestamp: new Date() },
    ];

    await new GeminiAPI(testApiKey).generateContent(
      'What should I plant next?',
      {
        landSize: 3,
        landUnit: 'hectares',
        soilType: 'Clay',
        climateZone: 'Subtropical',
        budgetRange: 0,
      },
      { history },
    );

    const [, requestInit] = fetchMock.mock.calls[0];
    const requestBody = JSON.parse(String(requestInit?.body)) as {
      contents: Array<{ role: string; parts: Array<{ text: string }> }>;
    };

    // Leading AI greeting is omitted so turns start with a user message.
    expect(requestBody.contents).toHaveLength(3);
    expect(requestBody.contents[0]).toEqual({
      role: 'user',
      parts: [{ text: 'I planted rice last summer.' }],
    });
    expect(requestBody.contents[1]).toEqual({
      role: 'model',
      parts: [{ text: 'Good choice for clay soil.' }],
    });
    expect(requestBody.contents[2].parts[0].text).toContain('Farm size: 3 hectares');
    expect(requestBody.contents[2].parts[0].text).toContain('Soil type: Clay');
    expect(requestBody.contents[2].parts[0].text).toContain('Budget: $0');
    expect(requestBody.contents[2].parts[0].text).toContain('What should I plant next?');
  });

  it('reports client errors without retrying them', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify({ error: { message: 'Invalid API key' } }), { status: 400 }),
    );
    vi.stubGlobal('fetch', fetchMock);

    await expect(new GeminiAPI(testApiKey).generateContent('Hello')).rejects.toThrow(
      'Gemini API error (400): Invalid API key',
    );
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it('reports safety-filtered empty responses without retrying', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify({
        candidates: [{ finishReason: 'SAFETY', content: { parts: [] } }],
      })),
    );
    vi.stubGlobal('fetch', fetchMock);

    await expect(new GeminiAPI(testApiKey).generateContent('Hello')).rejects.toThrow(
      'Gemini filtered this response (safety). Try rephrasing your question.',
    );
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it('cancels immediately when signal is already aborted', async () => {
    const fetchMock = vi.fn<typeof fetch>();
    vi.stubGlobal('fetch', fetchMock);

    const controller = new AbortController();
    controller.abort();

    await expect(
      new GeminiAPI(testApiKey).generateContent('Hello', undefined, { signal: controller.signal }),
    ).rejects.toThrow('The Gemini request was cancelled.');
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
