import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Img } from './Img';

describe('Img Component', () => {
  it('renders visibly', () => {
    render(<Img />);
    expect(screen.getByTestId('Img')).toBeVisible();
  });

  it('changes background color when disabled', () => {
    render(<Img disabled />);
    expect(screen.getByTestId('Img')).toHaveStyle({
      backgroundColor: '#cccccc',
    });
  });
});
