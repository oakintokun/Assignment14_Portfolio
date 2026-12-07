import type { ChangeEvent } from 'react';
import styled from 'styled-components';
import type { DropdownProps } from './Dropdown.types';

const StyledDropdown = styled.select<{
  $backgroundColor: string;
  $disabled: boolean;
}>`
  padding: 12px;
  border: 1px solid #94a3b8;
  border-radius: 8px;
  width: 100%;
  max-width: 320px;
  box-sizing: border-box;
  background-color: ${({ $backgroundColor, $disabled }) =>
    $disabled ? '#cccccc' : $backgroundColor};
  color: ${({ $disabled }) => ($disabled ? '#666666' : '#111827')};
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'default')};

  @media (max-width: 600px) {
    max-width: 100%;
    font-size: 14px;
  }
`;

export const Dropdown = ({
  backgroundColor = '#e0f2fe',
  disabled = false,
  options = ['Apple', 'Banana', 'Orange'],
  id,
  value,
  onChange,
}: DropdownProps) => (
  <StyledDropdown
    data-testid="Dropdown"
    id={id}
    disabled={disabled}
    value={value}
    onChange={(event: ChangeEvent<HTMLSelectElement>) => onChange?.(event.target.value)}
    $backgroundColor={backgroundColor}
    $disabled={disabled}
  >
    {options.map((option) => (
      <option key={option} value={option}>
        {option}
      </option>
    ))}
  </StyledDropdown>
);
