import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Label } from './Label';

describe('Label Component', () => {
  it('renders the label visibly', () => {
    render(<Label text="Username" />);

    expect(screen.getByText('Username')).toBeVisible();
  });

  it('changes background color when disabled', () => {
    render(<Label text="Username" disabled />);

    const label = screen.getByText('Username');

    expect(label).toHaveAttribute('aria-disabled', 'true');
    expect(label).toHaveStyle({
      backgroundColor: '#cccccc',
    });
  });
});
