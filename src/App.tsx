import { SearchForm } from './components/SearchForm/SearchForm';
import { WeatherResults } from './components/WeatherResults/WeatherResults';
import { useState } from 'react';

// GET https://wttr.in/London?format=j1

const mockResults = {
  current_condition: [
    {
      temp_C: '12',
      temp_F: '53',
    },
  ],
  nearest_area: [
    {
      areaName: [
        {
          value: "Shepherd's Bush",
        },
      ],
      country: [
        {
          value: 'United Kingdom',
        },
      ],
    },
  ],
};

type Units = 'metric' | 'imperial';

type SearchParams = {
  city: string;
  units: Units;
};

export function App() {
  const [searchParams, setSearchParams] = useState<SearchParams | null>(null);

  const handleSearch = (city: string, units: Units) => {
    setSearchParams({ city, units });
  };

  return (
    <main>
      <h1>Weather Dashboard</h1>

      <SearchForm onSearch={handleSearch} />

      {searchParams && (
        <WeatherResults
          city={mockResults.nearest_area[0].areaName[0].value}
          units={searchParams.units}
          current_condition={mockResults.current_condition}
        />

        // <WeatherResults
        //   city={searchParams.city}
        //   units={searchParams.units}
        //   current_condition={mockResults.current_condition}
        // />
      )}
    </main>
  );
}
