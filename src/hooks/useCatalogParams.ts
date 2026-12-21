import { useEffect } from 'react';
import { updateSearchParam } from '../utils/searchParams';
import { useSearchParams } from 'react-router';

export const useCatalogParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const rawPage = Number(searchParams.get('page') ?? '1');

  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const search = searchParams.get('search') ?? '';

  useEffect(() => {
    if (searchParams.get('page') !== String(page)) {
      setSearchParams(updateSearchParam(searchParams, 'page', String(page)), { replace: true });
    }
  }, [page, searchParams, setSearchParams]);

  const handlePageChange = (newPage: number) => {
    setSearchParams(updateSearchParam(searchParams, 'page', String(newPage)));
  };

  const handleSearch = (value: string) => {
    const params = new URLSearchParams(searchParams);

    if (value.trim()) {
      params.set('search', value.trim());
    } else {
      params.delete('search');
    }

    params.set('page', '1');
    setSearchParams(params);
  };

  return { page, search, handlePageChange, handleSearch };
};
