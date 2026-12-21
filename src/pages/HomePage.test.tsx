import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { expect, it, vi } from 'vitest';
import { useCharacters } from '../hooks/useCharacters';
import HomePage from './HomePage';

vi.mock('../hooks/useCharacters');

const mockUseCharacters = vi.mocked(useCharacters);

it('displays loading state', () => {
  mockUseCharacters.mockReturnValue({
    data: null,
    isLoading: true,
    error: null,
  });

  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );

  expect(screen.getByText('Loading...')).toBeInTheDocument();
});

it('displays error message', () => {
  mockUseCharacters.mockReturnValue({
    data: null,
    isLoading: false,
    error: 'Failed to fetch',
  });

  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );

  expect(screen.getByText('Error: Failed to fetch')).toBeInTheDocument();
});

it('displays message when no data is available', () => {
  mockUseCharacters.mockReturnValue({
    data: null,
    isLoading: false,
    error: null,
  });

  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );

  expect(screen.getByText('No characters found.')).toBeInTheDocument();
});
