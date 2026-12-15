import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WeatherResults } from './WeatherResults';

const mockWeather = [
  {
    temp_C: '12',
    temp_F: '54',
  },
];

describe('WeatherResults', () => {
  it('renders heading', () => {
    render(<WeatherResults city="London" units="metric" current_condition={mockWeather} />);

    expect(screen.getByRole('heading', { name: 'Weather Results' })).toBeInTheDocument();
  });

  it('renders temperature in Celsius', () => {
    render(<WeatherResults city="London" units="metric" current_condition={mockWeather} />);

    expect(screen.getByText('London: 12°C')).toBeInTheDocument();
  });

  it('renders temperature in Fahrenheit', () => {
    render(<WeatherResults city="London" units="imperial" current_condition={mockWeather} />);

    expect(screen.getByText('London: 54°F')).toBeInTheDocument();
  });
});
