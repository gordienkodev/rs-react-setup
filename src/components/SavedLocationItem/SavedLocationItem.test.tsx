import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useState } from 'react';
import { SavedLocationItem } from './SavedLocationItem';
import { fetchWeather } from '../../api/weather';
import type { SavedLocation } from '../../App';

vi.mock('../../api/weather', () => ({
  fetchWeather: vi.fn(),
}));

const location: SavedLocation = {
  id: '1',
  name: 'London',
  latitude: 51.5,
  longitude: -0.12,
  units: 'metric',
  status: 'success',
  weather: {
    tempC: 12,
    code: 122,
    fetchedAt: 1000,
  },
};

function TestList() {
  const [locations, setLocations] = useState([location]);

  return (
    <ul>
      {locations.map((item) => (
        <SavedLocationItem key={item.id} location={item} setSavedLocations={setLocations} />
      ))}
    </ul>
  );
}

describe('SavedLocationItem', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('renders and removes a saved location', () => {
    render(<TestList />);

    expect(screen.getByRole('listitem')).toHaveTextContent('London: 12°C');

    fireEvent.click(screen.getByRole('button', { name: 'Remove' }));

    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });

  it('refreshes weather successfully', async () => {
    vi.mocked(fetchWeather).mockResolvedValue({
      current_condition: [
        {
          temp_C: '18',
          temp_F: '64',
          weatherCode: '113',
        },
      ],
      nearest_area: [
        {
          latitude: '51.5',
          longitude: '-0.12',
        },
      ],
    });

    render(<TestList />);

    fireEvent.click(screen.getByRole('button', { name: 'Refresh' }));

    expect(screen.getByText('Loading...')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByRole('listitem')).toHaveTextContent('London: 18°C');
    });

    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
  });

  it('displays an error when refresh fails', async () => {
    vi.mocked(fetchWeather).mockRejectedValue(new Error('Network error'));

    render(<TestList />);

    fireEvent.click(screen.getByRole('button', { name: 'Refresh' }));

    expect(await screen.findByText('Error: Network error')).toBeInTheDocument();
  });
});
