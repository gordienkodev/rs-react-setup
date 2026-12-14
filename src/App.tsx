import { SearchForm } from './components/SearchForm/SearchForm';
import { WeatherResults } from './components/WeatherResults/WeatherResults';
import { useState } from 'react';
import { fetchWeather } from './api/weather';

type Units = 'metric' | 'imperial';

type SearchParams = {
  city: string;
  units: Units;
};

type WeatherData = {
  current_condition: {
    temp_C: string;
    temp_F: string;
  }[];
};

export function App() {
  const [searchParams, setSearchParams] = useState<SearchParams | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<WeatherData | null>(null);

  const handleSearch = (city: string, units: Units) => {
    setLoading(true);
    setError(null);
    setSearchParams({ city, units });
    fetchWeather(city)
      .then((data) => {
        setData(data);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Something went wrong');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <main>
      <h1>Weather Dashboard</h1>

      <SearchForm onSearch={handleSearch} />

      {loading && <div>Loading...</div>}
      {error && <div>Error: {error}</div>}

      {searchParams && data && !loading && !error && (
        <WeatherResults
          city={searchParams.city}
          units={searchParams.units}
          current_condition={data.current_condition}
        />
      )}
    </main>
  );
}
