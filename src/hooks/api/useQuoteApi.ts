import { useState } from 'react';
import type { Quote } from '@/types/quotes.types';
import { QuotesApi } from '@/services/api/quotesApi';

export const useQuoteApi = () => {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  
  const quotesApi = new QuotesApi();

  const fetchRandomQuote = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const newQuote = await quotesApi.getRandomQuote();
      setQuote(newQuote);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('An error occurred'));
    } finally {
      setIsLoading(false);
    }
  };

  return { quote, isLoading, error, fetchRandomQuote };
};
