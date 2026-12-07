import styled from 'styled-components';
import type { TableFooterProps } from './TableFooter.types';

const StyledTableFooter = styled.tfoot<{
  $backgroundColor: string;
  $disabled: boolean;
}>`
  background-color: ${({ $backgroundColor, $disabled }) =>
    $disabled ? '#cccccc' : $backgroundColor};
  color: ${({ $disabled }) => ($disabled ? '#666666' : '#111827')};
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'default')};
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  border-collapse: collapse;

  @media (max-width: 600px) {
    font-size: 14px;
  }
`;

export const TableFooter = ({
  children,
  backgroundColor = '#e0f2fe',
  disabled = false,
}: TableFooterProps) => (
  <StyledTableFooter
    data-testid="test-component"
    $backgroundColor={backgroundColor}
    $disabled={disabled}
    aria-disabled={disabled}
  >
    {children ?? (
      <tr>
        <td>Table Footer</td>
      </tr>
    )}
  </StyledTableFooter>
);
