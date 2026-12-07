import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Text } from './Text';

describe('Text Component', () => {
  it('renders the text visibly', () => {
    render(<Text text="Hello World" />);

    expect(screen.getByText('Hello World')).toBeVisible();
  });

  it('changes background color when disabled', () => {
    render(<Text text="Disabled Text" disabled />);

    const text = screen.getByText('Disabled Text');

    expect(text).toHaveStyle({
      backgroundColor: '#cccccc',
    });
    expect(text).toHaveAttribute('aria-disabled', 'true');
  });
});
