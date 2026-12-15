import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ErrorButton } from './ErrorButton';

describe('ErrorButton', () => {
  it('renders trigger error button', () => {
    render(<ErrorButton />);

    expect(screen.getByRole('button', { name: 'Trigger Error' })).toBeInTheDocument();
  });

  it('throws an error after clicking the button', () => {
    render(<ErrorButton />);

    expect(() => {
      fireEvent.click(screen.getByRole('button', { name: 'Trigger Error' }));
    }).toThrow('Test Error Boundary');
  });
});
