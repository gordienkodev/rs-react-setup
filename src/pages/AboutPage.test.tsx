import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import AboutPage from './AboutPage';

it('renders the About page', () => {
  render(<AboutPage />);

  expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument();

  expect(screen.getByText('Author: Pavel Gordienko')).toBeInTheDocument();

  expect(screen.getByRole('link', { name: 'RS School React Course' })).toHaveAttribute(
    'href',
    'https://rs.school/courses/reactjs',
  );
});
