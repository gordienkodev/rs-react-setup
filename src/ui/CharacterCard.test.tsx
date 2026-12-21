import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { expect, it } from 'vitest';
import CharacterCard from './CharacterCard';
import type { Character } from '../types';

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

it('renders character information and details link', () => {
  render(
    <MemoryRouter initialEntries={['/?page=2']}>
      <CharacterCard character={character} />
    </MemoryRouter>,
  );

  expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();

  expect(screen.getByRole('img')).toHaveAttribute('src', 'rick.png');

  expect(screen.getByRole('link')).toHaveAttribute('href', '/characters/1?page=2');
});
