import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it } from 'vitest';
import { Button } from './Button';

describe('Button Component', () => {
  it('renders the button visibly', () => {
    render(<Button text="Test Button" />);

    expect(screen.getByRole('button', { name: 'Test Button' })).toBeVisible();
  });

  it('changes background color when disabled', () => {
    render(<Button text="Test Button" disabled />);

    const button = screen.getByRole('button');

    expect(button).toBeDisabled();
    expect(button).toHaveStyle({
      backgroundColor: '#cccccc',
    });
  });
});
