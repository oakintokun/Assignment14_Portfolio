import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TableHeader } from './TableHeader';

const renderComponent = (disabled = false) =>
  render(
    <table>
      <TableHeader disabled={disabled} />
    </table>
  );

describe('TableHeader Component', () => {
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
