import { useSearchParams } from 'react-router';
import { useCharacters } from '../hooks/useCharacters';
import { CharacterList } from '../ui/CharacterList';
import Pagination from '../ui/Pagination';
import { useEffect } from 'react';

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const rawPage = Number(searchParams.get('page') ?? '1');

  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const search = searchParams.get('search') ?? '';

  const { data, isLoading, error } = useCharacters(page, search);

  useEffect(() => {
    if (searchParams.get('page') !== String(page)) {
      const params = new URLSearchParams(searchParams);
      params.set('page', String(page));

      setSearchParams(params, { replace: true });
    }
  }, [page, searchParams, setSearchParams]);

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(newPage));

    setSearchParams(params);
  };

  return (
    <div>
      {!isLoading && !error && data && (
        <Pagination
          currentPage={page}
          totalPages={data.info.pages}
          onPageChange={handlePageChange}
        />
      )}

      <h2>Character Catalog</h2>
      {isLoading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : data ? (
        <CharacterList characters={data.results} />
      ) : (
        <p>No characters found.</p>
      )}
    </div>
  );
}
