import type { Quote } from '@/types/quotes.types';
import { API_CONFIG } from '@/config/api.config';

export class QuotesApi {
  private baseUrl = API_CONFIG.quotes.baseUrl;

  async getRandomQuote(): Promise<Quote> {
    try {
      const response = await fetch(`${this.baseUrl}${API_CONFIG.quotes.endpoints.random}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch quote');
      }
      
      return await response.json();
    } catch (error) {
      throw new Error('Network error');
    }
  }
}
