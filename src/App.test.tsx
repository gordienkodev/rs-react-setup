import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { App } from './App';
import { fetchWeather } from './api/weather';

vi.mock('./api/weather', () => ({
  fetchWeather: vi.fn(),
}));

const mockWeather = {
  current_condition: [
    {
      temp_C: '12',
      temp_F: '54',
      weatherCode: '122',
    },
  ],
  nearest_area: [
    {
      latitude: '51.5',
      longitude: '-0.12',
    },
  ],
};

function searchCity() {
  fireEvent.change(screen.getByRole('textbox'), {
    target: { value: 'London' },
  });

  fireEvent.click(screen.getByRole('button', { name: 'Search' }));
}

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.resetAllMocks();
  });

  it('renders the starting heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
  });

  it('displays weather after successful search', async () => {
    vi.mocked(fetchWeather).mockResolvedValue(mockWeather);

    render(<App />);
    searchCity();

    expect(await screen.findByText('London: 12°C')).toBeInTheDocument();
  });

  it('shows and hides loading indicator', async () => {
    vi.mocked(fetchWeather).mockResolvedValue(mockWeather);

    render(<App />);
    searchCity();

    expect(screen.getByText('Loading...')).toBeInTheDocument();

    await screen.findByText('London: 12°C');

    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
  });

  it('displays error when weather request fails', async () => {
    vi.mocked(fetchWeather).mockRejectedValue(new Error('Network error'));

    render(<App />);
    searchCity();

    expect(await screen.findByText('Error: Network error')).toBeInTheDocument();
  });
});
