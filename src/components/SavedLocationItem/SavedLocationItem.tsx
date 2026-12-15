import { useEffect } from 'react';
import type { SavedLocation, WeatherData } from '../../App';
import { fetchWeather } from '../../api/weather';
import type { Dispatch, SetStateAction } from 'react';

type SavedLocationItemProps = {
  location: SavedLocation;
  setSavedLocations: Dispatch<SetStateAction<SavedLocation[]>>;
};

export function SavedLocationItem({ location, setSavedLocations }: SavedLocationItemProps) {
  const { id, name, status } = location;

  useEffect(() => {
    if (status !== 'loading') return;

    const controller = new AbortController();

    fetchWeather(name, controller.signal)
      .then((result: WeatherData) => {
        if (controller.signal.aborted) return;

        const currentWeather = result.current_condition?.[0];

        if (!currentWeather) {
          throw new Error('Weather data not found');
        }

        const weather = {
          tempC: Number(currentWeather.temp_C),
          code: Number(currentWeather.weatherCode),
          fetchedAt: Date.now(),
        };

        setSavedLocations((prevLocations) =>
          prevLocations.map((item) =>
            item.id === id
              ? {
                  ...item,
                  weather,
                  status: 'success',
                }
              : item,
          ),
        );
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;

        const errorMessage = err instanceof Error ? err.message : 'Something went wrong';

        setSavedLocations((prevLocations) =>
          prevLocations.map((item) =>
            item.id === id
              ? {
                  ...item,
                  status: 'error',
                  error: errorMessage,
                }
              : item,
          ),
        );
      });

    return () => {
      controller.abort();
    };
  }, [id, name, status, setSavedLocations]);

  const handleRefresh = () => {
    if (status === 'loading') return;

    setSavedLocations((prevLocations) =>
      prevLocations.map((item) =>
        item.id === id ? { ...item, status: 'loading', error: undefined } : item,
      ),
    );
  };

  const handleRemove = () => {
    setSavedLocations((prevLocations) => prevLocations.filter((item) => item.id !== id));
  };

  return (
    <li>
      {location.name}:{' '}
      {location.weather &&
        (location.units === 'metric'
          ? `${location.weather.tempC}°C`
          : `${Math.round(location.weather.tempC * 1.8 + 32)}°F`)}
      {status === 'loading' && <span> Loading...</span>}
      {status === 'error' && <span> Error: {location.error}</span>}
      <button onClick={handleRefresh} disabled={status === 'loading'}>
        Refresh
      </button>
      <button onClick={handleRemove}>Remove</button>
    </li>
  );
}
