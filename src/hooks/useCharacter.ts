import { useEffect, useState } from 'react';
import type { Character } from '../types';
import { fetchCharacterById } from '../api/characters';

export function useCharacter(id: string | undefined) {
  const [character, setCharacter] = useState<Character | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const characterId = id;
    const controller = new AbortController();

    async function fetchData() {
      setIsLoading(true);
      setError(null);
      setCharacter(null);

      try {
        const response = await fetchCharacterById(characterId, {
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setCharacter(response);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : 'Unknown error');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void fetchData();

    return () => controller.abort();
  }, [id]);

  return { character, isLoading, error };
}
