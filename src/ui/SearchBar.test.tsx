import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { SearchBar } from './SearchBar';

it('renders initial search value', () => {
  render(<SearchBar initialValue="Rick" onSearch={vi.fn()} />);

  expect(screen.getByRole('searchbox')).toHaveValue('Rick');
});

it('submits search value', () => {
  const onSearch = vi.fn();

  render(<SearchBar initialValue="" onSearch={onSearch} />);

  const input = screen.getByRole('searchbox');

  fireEvent.change(input, {
    target: { value: 'Morty' },
  });

  expect(input).toHaveValue('Morty');

  expect(onSearch).not.toHaveBeenCalled();

  fireEvent.click(screen.getByRole('button', { name: /search/i }));

  expect(onSearch).toHaveBeenCalledWith('Morty');
});

it('trims search value before submitting', () => {
  const onSearch = vi.fn();

  render(<SearchBar initialValue="  Rick  " onSearch={onSearch} />);

  fireEvent.click(screen.getByRole('button', { name: /search/i }));

  expect(onSearch).toHaveBeenCalledWith('Rick');
});

it('clears search when input becomes empty', () => {
  const onSearch = vi.fn();

  render(<SearchBar initialValue="Rick" onSearch={onSearch} />);

  const input = screen.getByRole('searchbox');

  fireEvent.change(input, {
    target: { value: '' },
  });

  expect(input).toHaveValue('');
  expect(onSearch).toHaveBeenCalledWith('');
});
