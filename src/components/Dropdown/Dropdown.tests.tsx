import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Dropdown } from './Dropdown';

describe('Dropdown Component', () => {
  it('renders visibly', () => {
    render(<Dropdown />);
    expect(screen.getByTestId('Dropdown')).toBeVisible();
  });

  it('changes background color when disabled', () => {
    render(<Dropdown disabled />);
    expect(screen.getByTestId('Dropdown')).toHaveStyle({
      backgroundColor: '#cccccc',
    });
  });
});
