import { Outlet } from 'react-router';
import { CharacterList } from '../ui/CharacterList';
import Pagination from '../ui/Pagination';
import './HomePage.css';
import { SearchBar } from '../ui/SearchBar';
import { useCharacters } from '../hooks/useCharacters';
import { useCatalogParams } from '../hooks/useCatalogParams';

export default function HomePage() {
  const { page, search, handlePageChange, handleSearch } = useCatalogParams();

  const { data, isLoading, error } = useCharacters(page, search);

  return (
    <div>
      {!isLoading && !error && data && (
        <Pagination
          currentPage={page}
          totalPages={data.info.pages}
          onPageChange={handlePageChange}
        />
      )}

      <SearchBar key={search} initialValue={search} onSearch={handleSearch} />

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
