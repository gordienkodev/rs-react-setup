import type { Character } from '../types';

interface CharacterCardProps {
  character: Character;
}

export default function CharacterCard({ character }: CharacterCardProps) {
  return (
    <div className="character-card">
      <h3>{character.name}</h3>
      <img src={character.image} alt={character.name} />
      <p>Species: {character.species}</p>
      <p>Gender: {character.gender}</p>
    </div>
  );
}
