import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { expect, it } from 'vitest';
import { CharacterList } from './CharacterList';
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

it('renders a list of characters', () => {
  const characters = [character, { ...character, id: 2, name: 'Morty Smith' }];

  render(
    <MemoryRouter>
      <CharacterList characters={characters} />
    </MemoryRouter>,
  );

  expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
  expect(screen.getByText('Morty Smith')).toBeInTheDocument();

  expect(screen.getAllByRole('link')).toHaveLength(2);
});

it('renders no cards when the character list is empty', () => {
  render(
    <MemoryRouter>
      <CharacterList characters={[]} />
    </MemoryRouter>,
  );

  expect(screen.queryAllByRole('link')).toHaveLength(0);
});
