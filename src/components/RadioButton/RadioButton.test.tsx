import { render, screen } from '@testing-library/react';
import { RadioButton } from './RadioButton';

describe('RadioButton Component', () => {
  it('renders visibly', () => {
    render(<RadioButton />);
    expect(screen.getByTestId('RadioButton')).toBeVisible();
  });

  it('changes background color when disabled', () => {
    render(<RadioButton disabled />);
    expect(screen.getByTestId('RadioButton')).toHaveStyle({
      backgroundColor: '#cccccc',
    });
  });
});
