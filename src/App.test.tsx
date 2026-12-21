import { render, screen } from '@testing-library/react';
import { App } from './App';
import { MemoryRouter } from 'react-router';
import { vi } from 'vitest';
import { useCharacters } from './hooks/useCharacters';

vi.mock('./hooks/useCharacters');

vi.mocked(useCharacters).mockReturnValue({
  data: null,
  isLoading: false,
  error: null,
});

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
describe('App', () => {
  it('renders the starting heading', () => {
    render(<App />, { wrapper: MemoryRouter });

    expect(screen.getByRole('heading', { name: /character catalog/iu })).toBeInTheDocument();
  });
});
