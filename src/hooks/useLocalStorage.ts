import { useState, useEffect } from 'react';
import type { SavedLocation } from '../App';

export const useLocalStorage = (key: string) => {
  const [value, setValue] = useState<SavedLocation[]>(() => {
    try {
      const stored = localStorage.getItem(key);

      if (!stored) return [];

      const locations: SavedLocation[] = JSON.parse(stored);

      return locations.map((location) =>
        location.status === 'loading' ? { ...location, status: 'idle' } : location,
      );
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
};
