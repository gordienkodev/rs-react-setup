import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import { fetchCharacterById } from '../api/characters';
import { useCharacter } from './useCharacter';
import type { Character } from '../types';

vi.mock('../api/characters');

const mockFetchCharacter = vi.mocked(fetchCharacterById);

const mockCharacter: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Earth', url: '' },
  image: '',
  episode: [],
  url: '',
  created: '',
};

beforeEach(() => {
  vi.resetAllMocks();
});

it('fetches character successfully', async () => {
  mockFetchCharacter.mockResolvedValue(mockCharacter);

  const { result } = renderHook(() => useCharacter('1'));

  await waitFor(() => {
    expect(result.current.isLoading).toBe(false);
  });

  expect(result.current.character).toEqual(mockCharacter);
  expect(result.current.error).toBeNull();

  expect(mockFetchCharacter).toHaveBeenCalledWith('1', { signal: expect.any(AbortSignal) });
});

it('handles character fetching error', async () => {
  mockFetchCharacter.mockRejectedValue(new Error('Failed to fetch'));

  const { result } = renderHook(() => useCharacter('1'));

  await waitFor(() => {
    expect(result.current.error).toBe('Failed to fetch');
  });

  expect(result.current.character).toBeNull();
  expect(result.current.isLoading).toBe(false);
});

it('does not fetch character without id', () => {
  renderHook(() => useCharacter(undefined));

  expect(mockFetchCharacter).not.toHaveBeenCalled();
});

it('aborts request on unmount', () => {
  mockFetchCharacter.mockImplementation(() => new Promise(() => {}));

  const { unmount } = renderHook(() => useCharacter('1'));

  const signal = mockFetchCharacter.mock.calls[0]?.[1]?.signal;

  expect(signal?.aborted).toBe(false);

  unmount();

  expect(signal?.aborted).toBe(true);
});
