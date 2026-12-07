import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TableRow } from './TableRow';

const renderComponent = (disabled = false) =>
  render(
    <table>
      <tbody>
        <TableRow disabled={disabled} />
      </tbody>
    </table>
  );

describe('TableRow Component', () => {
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
