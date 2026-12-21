import { Outlet, useSearchParams } from 'react-router';
import { useCharacters } from '../hooks/useCharacters';
import { CharacterList } from '../ui/CharacterList';
import Pagination from '../ui/Pagination';
import { useEffect } from 'react';
import { updateSearchParam } from '../utils/searchParams';
import './HomePage.css';

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const rawPage = Number(searchParams.get('page') ?? '1');

  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const search = searchParams.get('search') ?? '';

  const { data, isLoading, error } = useCharacters(page, search);

  useEffect(() => {
    if (searchParams.get('page') !== String(page)) {
      setSearchParams(updateSearchParam(searchParams, 'page', String(page)), { replace: true });
    }
  }, [page, searchParams, setSearchParams]);

  const handlePageChange = (newPage: number) => {
    setSearchParams(updateSearchParam(searchParams, 'page', String(newPage)));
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

      <div className="catalog-layout">
        <div className="catalog-list">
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

        <aside className="catalog-details">
          <Outlet />
        </aside>
      </div>
    </div>
  );
}
