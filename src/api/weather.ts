export const fetchWeather = async (city: string) => {
  const response = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);

  if (!response.ok) {
    throw new Error('Failed to fetch weather');
  }

  return response.json();
};
