export const fetchWeather = async (city: string, signal?: AbortSignal) => {
  const response = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`, { signal });

  if (!response.ok) {
    throw new Error('Failed to fetch weather');
  }

  return response.json();
};
