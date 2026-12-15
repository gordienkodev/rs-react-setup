import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useLocalStorage } from './useLocalStorage';
import type { SavedLocation } from '../App';

const location: SavedLocation = {
  id: '1',
  name: 'London',
  latitude: 51.5,
  longitude: -0.12,
  units: 'metric',
  status: 'success',
  weather: {
    tempC: 12,
    code: 122,
    fetchedAt: 1000,
  },
};

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns an empty array initially', () => {
    const { result } = renderHook(() => useLocalStorage('savedLocations'));

    expect(result.current[0]).toEqual([]);
  });

  it('saves locations to localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('savedLocations'));

    act(() => {
      result.current[1]([location]);
    });

    expect(localStorage.getItem('savedLocations')).toBe(JSON.stringify([location]));
  });

  it('restores saved locations', () => {
    localStorage.setItem('savedLocations', JSON.stringify([location]));

    const { result } = renderHook(() => useLocalStorage('savedLocations'));

    expect(result.current[0]).toEqual([location]);
  });
});
