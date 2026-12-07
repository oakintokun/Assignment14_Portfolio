import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Table } from './Table';

const renderComponent = (disabled = false) => render(<Table disabled={disabled} />);

describe('Table Component', () => {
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
