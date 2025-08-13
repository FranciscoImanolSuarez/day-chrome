import { describe, it, expect, vi } from 'vitest';
import { QuotesApi } from '@/services/api/quotesApi';

describe('QuotesApi', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('fetches a random quote successfully', async () => {
    const mockQuote = {
      _id: '123',
      content: 'Test quote',
      author: 'Test Author',
      tags: ['test'],
      length: 10
    };

    // Mock fetch
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockQuote)
    });

    const api = new QuotesApi();
    const quote = await api.getRandomQuote();

    expect(quote).toEqual(mockQuote);
    expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/random'));
  });

  it('handles fetch errors correctly', async () => {
    // Mock fetch to fail
    global.fetch = vi.fn().mockRejectedValue(new Error('Network error'));

    const api = new QuotesApi();
    await expect(api.getRandomQuote()).rejects.toThrow('Network error');
  });

  it('handles non-ok responses correctly', async () => {
    // Mock fetch with non-ok response
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 404
    });

    const api = new QuotesApi();
    await expect(api.getRandomQuote()).rejects.toThrow('Failed to fetch quote');
  });
});
