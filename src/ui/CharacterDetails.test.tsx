import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router';
import { expect, it, vi } from 'vitest';
import { useCharacter } from '../hooks/useCharacter';
import CharacterDetails from './CharacterDetails';
import type { Character } from '../types';

vi.mock('../hooks/useCharacter');

const mockUseCharacter = vi.mocked(useCharacter);

const character: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Earth', url: '' },
  image: 'rick.png',
  episode: [],
  url: '',
  created: '',
};

function renderDetails() {
  return render(
    <MemoryRouter initialEntries={['/characters/1?page=2']}>
      <Routes>
        <Route path="/characters/:id" element={<CharacterDetails />} />
      </Routes>
    </MemoryRouter>,
  );
}

it('renders character details', () => {
  mockUseCharacter.mockReturnValue({
    character,
    isLoading: false,
    error: null,
  });

  renderDetails();

  expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();

  expect(screen.getByRole('img')).toHaveAttribute('src', 'rick.png');

  expect(screen.getByRole('link', { name: 'Close' })).toHaveAttribute('href', '/?page=2');

  expect(mockUseCharacter).toHaveBeenCalledWith('1');
});

it('displays loading state', () => {
  mockUseCharacter.mockReturnValue({
    character: null,
    isLoading: true,
    error: null,
  });

  renderDetails();

  expect(screen.getByText('Loading character...')).toBeInTheDocument();
});

it('displays error message', () => {
  mockUseCharacter.mockReturnValue({
    character: null,
    isLoading: false,
    error: 'Failed to fetch',
  });

  renderDetails();

  expect(screen.getByText(/Failed to fetch/i)).toBeInTheDocument();
});

it('displays character not found message', () => {
  mockUseCharacter.mockReturnValue({
    character: null,
    isLoading: false,
    error: null,
  });

  renderDetails();

  expect(screen.getByText(/character not found/i)).toBeInTheDocument();
});
