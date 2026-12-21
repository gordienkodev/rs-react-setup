import CharacterCard from './CharacterCard';
import type { Character } from '../types';

export const CharacterList = ({ characters }: { characters: Character[] | null }) => {
  return characters
    ? characters.map((character) => <CharacterCard key={character.id} character={character} />)
    : null;
};
