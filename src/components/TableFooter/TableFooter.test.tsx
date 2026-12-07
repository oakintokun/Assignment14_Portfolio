import { render, screen } from '@testing-library/react';
import { TableFooter } from './TableFooter';

const renderComponent = (disabled = false) =>
  render(
    <table>
      <TableFooter disabled={disabled} />
    </table>
  );

describe('TableFooter Component', () => {
  it('renders visibly', () => {
    renderComponent();
    expect(screen.getByTestId('test-component')).toBeVisible();
  });

  it('changes background color when disabled', () => {
    renderComponent(true);
    expect(screen.getByTestId('test-component')).toHaveStyle({
      backgroundColor: '#cccccc',
    });
  });
});
