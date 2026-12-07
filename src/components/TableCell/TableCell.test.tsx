import { render, screen } from '@testing-library/react';
import { TableCell } from './TableCell';

describe('TableCell Component', () => {
  it('renders the cell visibly', () => {
    render(
      <table>
        <tbody>
          <tr>
            <TableCell>Test Cell</TableCell>
          </tr>
        </tbody>
      </table>
    );

    expect(screen.getByRole('cell')).toBeVisible();
  });

  it('changes background color when disabled', () => {
    render(
      <table>
        <tbody>
          <tr>
            <TableCell disabled>Disabled Cell</TableCell>
          </tr>
        </tbody>
      </table>
    );

    expect(screen.getByRole('cell')).toHaveStyle({
      backgroundColor: '#cccccc',
    });
  });
});
