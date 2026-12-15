import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ErrorBoundary } from './ErrorBoundary';
import { ErrorButton } from '../ErrorButton/ErrorButton';

describe('ErrorBoundary', () => {
  it('renders children when there is no error', () => {
    render(
      <ErrorBoundary>
        <div>Test content</div>
      </ErrorBoundary>,
    );

    expect(screen.getByText('Test content')).toBeInTheDocument();
  });

  it('renders fallback when an error occurs', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    try {
      render(
        <ErrorBoundary>
          <ErrorButton />
        </ErrorBoundary>,
      );

      fireEvent.click(screen.getByRole('button', { name: /trigger error/iu }));

      expect(screen.getByText('Something went wrong.')).toBeInTheDocument();

      expect(consoleSpy).toHaveBeenCalled();
    } finally {
      consoleSpy.mockRestore();
    }
  });
});
