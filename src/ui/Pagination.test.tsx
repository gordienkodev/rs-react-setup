import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import Pagination from './Pagination';

it('renders pagination and handles page changes', () => {
  const onPageChange = vi.fn();

  render(<Pagination currentPage={2} totalPages={5} onPageChange={onPageChange} />);

  expect(screen.getByText('Page 2 of 5')).toBeInTheDocument();

  const previousButton = screen.getByRole('button', {
    name: /previous/i,
  });

  const nextButton = screen.getByRole('button', {
    name: /next/i,
  });

  expect(previousButton).toBeEnabled();
  expect(nextButton).toBeEnabled();

  fireEvent.click(nextButton);

  expect(onPageChange).toHaveBeenLastCalledWith(3);

  fireEvent.click(previousButton);

  expect(onPageChange).toHaveBeenLastCalledWith(1);

  expect(onPageChange).toHaveBeenCalledTimes(2);
});

it('disables previous button on the first page', () => {
  render(<Pagination currentPage={1} totalPages={5} onPageChange={vi.fn()} />);

  expect(screen.getByRole('button', { name: /previous/i })).toBeDisabled();

  expect(screen.getByRole('button', { name: /next/i })).toBeEnabled();
});

it('disables next button on the last page', () => {
  render(<Pagination currentPage={5} totalPages={5} onPageChange={vi.fn()} />);

  expect(screen.getByRole('button', { name: /previous/i })).toBeEnabled();

  expect(screen.getByRole('button', { name: /next/i })).toBeDisabled();
});
