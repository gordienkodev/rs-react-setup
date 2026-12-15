import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchWeather } from './weather';

describe('fetchWeather', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns weather data on successful response', async () => {
    const mockData = {
      current_condition: [
        {
          temp_C: '12',
          temp_F: '54',
        },
      ],
    };

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockData),
      }),
    );

    const result = await fetchWeather('London');

    expect(result).toEqual(mockData);
  });

  it('throws an error when response is not ok', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
      }),
    );

    await expect(fetchWeather('London')).rejects.toThrow('Failed to fetch weather');
  });
});
