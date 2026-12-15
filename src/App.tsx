import { SearchForm } from './components/SearchForm/SearchForm';
import { WeatherResults } from './components/WeatherResults/WeatherResults';
import { useState } from 'react';
import { fetchWeather } from './api/weather';
import { useLocalStorage } from './hooks/useLocalStorage';

type Units = 'metric' | 'imperial';

type Status = 'idle' | 'loading' | 'success' | 'error';

type SearchParams = {
  city: string;
  units: Units;
};

type WeatherData = {
  current_condition: {
    temp_C: string;
    temp_F: string;
    weatherCode: string;
  }[];
  nearest_area: {
    latitude: string;
    longitude: string;
  }[];
};

export type SavedLocation = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: {
    tempC: number;
    code: number;
    fetchedAt: number;
  };
  status: Status;
  error?: string;
};

export function App() {
  const [searchParams, setSearchParams] = useState<SearchParams | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<(WeatherData & { fetchedAt: number }) | null>(null);
  const [savedLocations, setSavedLocations] = useLocalStorage('savedLocations');

  const handleSearch = (city: string, units: Units) => {
    if (loading || !city.trim()) return;

    setLoading(true);
    setError(null);
    setData(null);
    setSearchParams({ city: city.trim(), units });

    fetchWeather(city.trim())
      .then((result: WeatherData) => {
        if (!result.current_condition?.[0]) {
          throw new Error('Weather data not found');
        }

        setData({
          ...result,
          fetchedAt: Date.now(),
        });
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Something went wrong');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleSaveLocation = () => {
    if (!data || !searchParams || loading || error) return;

    const currentWeather = data.current_condition[0];
    const area = data.nearest_area?.[0];

    if (!currentWeather || !area) return;

    const newLocation: SavedLocation = {
      id: crypto.randomUUID(),
      name: searchParams.city,
      latitude: Number(area.latitude),
      longitude: Number(area.longitude),
      units: searchParams.units,
      weather: {
        tempC: Number(currentWeather.temp_C),
        code: Number(currentWeather.weatherCode),
        fetchedAt: data.fetchedAt,
      },
      status: 'success',
    };

    setSavedLocations((prevLocations) => {
      const exists = prevLocations.some(
        (location) => location.name.toLowerCase() === newLocation.name.toLowerCase(),
      );

      if (exists) return prevLocations;

      return [...prevLocations, newLocation];
    });
  };

  const handleRemoveLocation = (id: string) => {
    setSavedLocations((prevLocations) => prevLocations.filter((location) => location.id !== id));
  };

  const handleRefreshLocation = (location: SavedLocation) => {
    if (location.status === 'loading') return;

    setSavedLocations((prevLocations) =>
      prevLocations.map((item) =>
        item.id === location.id ? { ...item, status: 'loading', error: undefined } : item,
      ),
    );

    fetchWeather(location.name)
      .then((result: WeatherData) => {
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
            item.id === location.id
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
        const errorMessage = err instanceof Error ? err.message : 'Something went wrong';

        setSavedLocations((prevLocations) =>
          prevLocations.map((item) =>
            item.id === location.id
              ? {
                  ...item,
                  status: 'error',
                  error: errorMessage,
                }
              : item,
          ),
        );
      });
  };

  return (
    <main>
      <h1>Weather Dashboard</h1>

      <SearchForm onSearch={handleSearch} />

      {loading && <div>Loading...</div>}
      {error && <div>Error: {error}</div>}

      {searchParams && data && !loading && !error && (
        <>
          <WeatherResults
            city={searchParams.city}
            units={searchParams.units}
            current_condition={data.current_condition}
          />

          <button onClick={handleSaveLocation}>Save location</button>
        </>
      )}

      <h2>Saved Locations</h2>

      <ul>
        {savedLocations.map((location) => (
          <li key={location.id}>
            {location.name}:{' '}
            {location.weather &&
              (location.units === 'metric'
                ? `${location.weather.tempC}°C`
                : `${Math.round(location.weather.tempC * 1.8 + 32)}°F`)}
            {location.status === 'loading' && <span> Loading...</span>}
            {location.status === 'error' && <span> Error: {location.error}</span>}
            <button
              onClick={() => handleRefreshLocation(location)}
              disabled={location.status === 'loading'}
            >
              Refresh
            </button>
            <button onClick={() => handleRemoveLocation(location.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
