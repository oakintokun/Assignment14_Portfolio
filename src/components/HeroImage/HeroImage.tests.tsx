import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HeroImage } from './HeroImage';

describe('HeroImage Component', () => {
  it('renders visibly', () => {
    render(<HeroImage />);
    expect(screen.getByTestId('HeroImage')).toBeVisible();
  });

  it('changes background color when disabled', () => {
    render(<HeroImage disabled />);
    expect(screen.getByTestId('HeroImage')).toHaveStyle({
      backgroundColor: '#cccccc',
    });
  });
});
