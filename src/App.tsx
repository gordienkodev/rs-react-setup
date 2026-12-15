import { SearchForm } from './components/SearchForm/SearchForm';
import { WeatherResults } from './components/WeatherResults/WeatherResults';
import { useState, useEffect } from 'react';
import { fetchWeather } from './api/weather';
import { useLocalStorage } from './hooks/useLocalStorage';
import { SavedLocationItem } from './components/SavedLocationItem/SavedLocationItem';
import { ErrorButton } from './components/ErrorButton/ErrorButton';

type Units = 'metric' | 'imperial';

type Status = 'idle' | 'loading' | 'success' | 'error';

type SearchParams = {
  city: string;
  units: Units;
};

export type WeatherData = {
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

  useEffect(() => {
    if (!searchParams) return;

    const controller = new AbortController();

    fetchWeather(searchParams.city, controller.signal)
      .then((result: WeatherData) => {
        if (controller.signal.aborted) return;

        if (!result.current_condition?.[0]) {
          throw new Error('Weather data not found');
        }

        setData({
          ...result,
          fetchedAt: Date.now(),
        });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;

        setError(err instanceof Error ? err.message : 'Something went wrong');
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [searchParams]);

  const handleSearch = (city: string, units: Units) => {
    if (loading || !city.trim()) return;

    setLoading(true);
    setError(null);
    setData(null);
    setSearchParams({ city: city.trim(), units });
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
          <SavedLocationItem
            key={location.id}
            location={location}
            setSavedLocations={setSavedLocations}
          />
        ))}
      </ul>
      <ErrorButton />
    </main>
  );
}
