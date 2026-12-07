import styled from 'styled-components';
import type { TableProps } from './Table.types';

const StyledTable = styled.table<{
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

export const Table = ({ children, backgroundColor = '#e0f2fe', disabled = false }: TableProps) => (
  <StyledTable
    data-testid="test-component"
    $backgroundColor={backgroundColor}
    $disabled={disabled}
    aria-disabled={disabled}
  >
    {children ?? (
      <tbody>
        <tr>
          <td>Sample data</td>
        </tr>
      </tbody>
    )}
  </StyledTable>
);
