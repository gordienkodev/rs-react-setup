export function updateSearchParam(
  searchParams: URLSearchParams,
  key: string,
  value: string,
): URLSearchParams {
  const params = new URLSearchParams(searchParams);
  params.set(key, value);

  return params;
}
