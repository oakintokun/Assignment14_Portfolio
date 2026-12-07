import styled from 'styled-components';
import type { TableCellProps } from './TableCell.types';

const StyledTableCell = styled.td<{
  $backgroundColor: string;
  $disabled: boolean;
}>`
  padding: 12px 16px;
  border: 1px solid #dddddd;
  background-color: ${({ $backgroundColor, $disabled }) =>
    $disabled ? '#cccccc' : $backgroundColor};
  color: ${({ $disabled }) => ($disabled ? '#666666' : '#111827')};
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'default')};
  overflow-wrap: anywhere;

  @media (max-width: 600px) {
    padding: 8px;
    font-size: 14px;
  }
`;

export const TableCell = ({
  children = 'Table Cell',
  backgroundColor = '#ffffff',
  disabled = false,
}: TableCellProps) => {
  return (
    <StyledTableCell
      $backgroundColor={backgroundColor}
      $disabled={disabled}
      aria-disabled={disabled}
    >
      {children}
    </StyledTableCell>
  );
};
