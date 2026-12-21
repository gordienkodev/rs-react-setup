import { useState } from 'react';

interface SearchBarProps {
  initialValue: string;
  onSearch: (value: string) => void;
}

export const SearchBar = ({ initialValue, onSearch }: SearchBarProps) => {
  const [value, setValue] = useState(initialValue);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(value.trim());
      }}
    >
      <input
        type="search"
        placeholder="Search characters..."
        value={value}
        onChange={(event) => {
          const newValue = event.target.value;

          setValue(newValue);

          if (newValue === '') {
            onSearch('');
          }
        }}
      />
      <button type="submit">Search</button>
    </form>
  );
};
