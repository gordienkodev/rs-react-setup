import { useState } from 'react';

type Units = 'metric' | 'imperial';

type SearchFormProps = {
  onSearch: (city: string, units: Units) => void;
};

export const SearchForm = ({ onSearch }: SearchFormProps) => {
  const [units, setUnits] = useState<Units>('metric');
  const [city, setCity] = useState('');

  return (
    <div>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter a city name"
      />

      <select value={units} onChange={(e) => setUnits(e.target.value as Units)} name="select">
        <option value="metric">Celsius</option>
        <option value="imperial">Fahrenheit</option>
      </select>
      <button onClick={() => onSearch(city, units)}>Search</button>
    </div>
  );
};
