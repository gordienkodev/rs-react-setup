import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { expect, it } from 'vitest';
import { NotFoundPage } from './NotFoundPage';

it('renders the 404 page with a link back to the catalog', () => {
  render(
    <MemoryRouter>
      <NotFoundPage />
    </MemoryRouter>,
  );

  expect(screen.getByRole('heading', { name: /404/i })).toBeInTheDocument();

  expect(screen.getByText(/the page you are looking for/i)).toBeInTheDocument();

  expect(screen.getByRole('link', { name: /back to character catalog/i })).toHaveAttribute(
    'href',
    '/',
  );
});
