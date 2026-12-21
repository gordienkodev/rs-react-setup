import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import { fetchCharacters } from '../api/characters';
import { useCharacters } from './useCharacters';
import type { CharactersResponse } from '../types';

vi.mock('../api/characters');

const mockFetchCharacters = vi.mocked(fetchCharacters);

const mockData: CharactersResponse = {
  info: {
    count: 0,
    pages: 0,
    next: null,
    prev: null,
  },
  results: [],
};

beforeEach(() => {
  vi.resetAllMocks();
});

it('fetches characters successfully', async () => {
  mockFetchCharacters.mockResolvedValue(mockData);

  const { result } = renderHook(() => useCharacters(1, ''));

  await waitFor(() => {
    expect(result.current.isLoading).toBe(false);
  });

  expect(result.current.data).toEqual(mockData);
  expect(result.current.error).toBeNull();

  expect(mockFetchCharacters).toHaveBeenCalledWith(1, '', { signal: expect.any(AbortSignal) });
});

it('handles characters fetching error', async () => {
  mockFetchCharacters.mockRejectedValue(new Error('Failed to fetch'));

  const { result } = renderHook(() => useCharacters(1, ''));

  await waitFor(() => {
    expect(result.current.error).toBe('Failed to fetch');
  });

  expect(result.current.isLoading).toBe(false);
});

it('refetches characters when parameters change', async () => {
  mockFetchCharacters.mockResolvedValue(mockData);

  const { rerender } = renderHook(({ page, search }) => useCharacters(page, search), {
    initialProps: {
      page: 1,
      search: '',
    },
  });

  rerender({
    page: 2,
    search: 'Rick',
  });

  await waitFor(() => {
    expect(mockFetchCharacters).toHaveBeenLastCalledWith(2, 'Rick', {
      signal: expect.any(AbortSignal),
    });
  });
});

it('aborts request on unmount', () => {
  mockFetchCharacters.mockImplementation(() => new Promise(() => {}));

  const { unmount } = renderHook(() => useCharacters(1, ''));

  const signal = mockFetchCharacters.mock.calls[0]?.[2]?.signal;

  expect(signal?.aborted).toBe(false);

  unmount();

  expect(signal?.aborted).toBe(true);
});
