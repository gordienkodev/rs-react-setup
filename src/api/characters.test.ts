import { afterEach, expect, it, vi } from 'vitest';
import { fetchCharacters, fetchCharacterById } from './characters';

afterEach(() => {
  vi.unstubAllGlobals();
});

it('fetches characters successfully', async () => {
  const mockData = {
    info: {
      count: 0,
      pages: 0,
      next: null,
      prev: null,
    },
    results: [],
  };

  const fetchMock = vi
    .fn()
    .mockResolvedValue(new Response(JSON.stringify(mockData), { status: 200 }));

  vi.stubGlobal('fetch', fetchMock);

  const result = await fetchCharacters();

  expect(result).toEqual(mockData);
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('fetches a character by id', async () => {
  const mockData = {
    id: 1,
    name: 'Rick Sanchez',
  };

  const fetchMock = vi
    .fn()
    .mockResolvedValue(new Response(JSON.stringify(mockData), { status: 200 }));

  vi.stubGlobal('fetch', fetchMock);

  const result = await fetchCharacterById('1');

  expect(result).toEqual(mockData);

  expect(fetchMock).toHaveBeenCalledWith('https://rickandmortyapi.com/api/character/1', {
    signal: undefined,
  });
});

it('fetches characters with pagination and search', async () => {
  const fetchMock = vi
    .fn()
    .mockResolvedValue(new Response(JSON.stringify({ results: [] }), { status: 200 }));

  vi.stubGlobal('fetch', fetchMock);

  await fetchCharacters(2, 'Rick');

  expect(fetchMock).toHaveBeenCalledWith(
    'https://rickandmortyapi.com/api/character?page=2&name=Rick',
    { signal: undefined },
  );
});

it('throws an error when fetching characters fails', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 500 })));

  await expect(fetchCharacters()).rejects.toThrow('HTTP error: 500');
});

it('throws an error when character is not found', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 404 })));

  await expect(fetchCharacterById('999')).rejects.toThrow('HTTP error: 404');
});
