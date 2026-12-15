import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SearchForm } from './SearchForm';

describe('SearchForm', () => {
  it('searches city in metric units', () => {
    const onSearch = vi.fn();

    render(<SearchForm onSearch={onSearch} />);

    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: 'London' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSearch).toHaveBeenCalledWith('London', 'metric');
  });

  it('searches city in imperial units', () => {
    const onSearch = vi.fn();

    render(<SearchForm onSearch={onSearch} />);

    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: 'London' },
    });

    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: 'imperial' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSearch).toHaveBeenCalledWith('London', 'imperial');
  });
});
