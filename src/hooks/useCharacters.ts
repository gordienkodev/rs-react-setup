import { useState, useEffect } from 'react';
import type { CharactersResponse } from '../types';
import { fetchCharacters } from '../api/characters';

export function useCharacters(page: number, search: string) {
  const [data, setData] = useState<CharactersResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetchCharacters(page, search, { signal: controller.signal });
        if (!response) {
          setError('No data received');
        }
        setData(response);
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }

        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('An unknown error occurred');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void fetchData();

    return () => {
      controller.abort();
    };
  }, [page, search]);

  return { data, isLoading, error };
}
