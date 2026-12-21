import type { Character, CharactersResponse } from '../types';

export async function fetchCharacters(
  page: number = 1,
  search: string = '',
  { signal }: { signal?: AbortSignal } = {},
): Promise<CharactersResponse> {
  const params = new URLSearchParams({
    page: String(page),
  });

  if (search.trim()) {
    params.set('name', search.trim());
  }

  const url = `https://rickandmortyapi.com/api/character?${params}`;

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  return response.json();
}

export async function fetchCharacterById(
  id: string,
  { signal }: { signal?: AbortSignal } = {},
): Promise<Character> {
  const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`, { signal });

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  return response.json();
}
