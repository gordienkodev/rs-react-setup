import { Link, useLocation, useParams } from 'react-router';
import { useCharacter } from '../hooks/useCharacter';

export default function CharacterDetails() {
  const { id } = useParams();
  const { character, isLoading, error } = useCharacter(id);
  const { search } = useLocation();

  return (
    <div>
      <Link to={`/${search}`}>Close</Link>
      <h3>Character Details</h3>
      <p>Character ID: {id}</p>
      {isLoading ? (
        <p>Loading character...</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : character ? (
        <div>
          <h4>{character.name}</h4>
          <img src={character.image} alt={character.name} />
          <p>Species: {character.species}</p>
          <p>Gender: {character.gender}</p>
        </div>
      ) : (
        <p>Character not found.</p>
      )}
    </div>
  );
}
