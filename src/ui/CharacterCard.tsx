import type { Character } from '../types';
import { Link, useLocation } from 'react-router';

interface CharacterCardProps {
  character: Character;
}

export default function CharacterCard({ character }: CharacterCardProps) {
  const { search } = useLocation();

  return (
    <Link to={`/characters/${character.id}${search}`}>
      <h3>{character.name}</h3>
      <img src={character.image} alt={character.name} />
      <p>Species: {character.species}</p>
      <p>Gender: {character.gender}</p>
    </Link>
  );
}
