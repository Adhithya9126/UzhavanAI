import { afterEach, describe, expect, it, vi } from 'vitest';
import { GeminiAPI } from './geminiApi';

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
});
