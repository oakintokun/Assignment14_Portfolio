import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Card } from './Card';

describe('Card Component', () => {
  it('renders visibly', () => {
    render(<Card />);
    expect(screen.getByTestId('Card')).toBeVisible();
  });

  it('changes background color when disabled', () => {
    render(<Card disabled />);
    expect(screen.getByTestId('Card')).toHaveStyle({
      backgroundColor: '#cccccc',
    });
  });
});
