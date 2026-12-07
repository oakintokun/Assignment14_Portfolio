import styled from 'styled-components';
import type { LabelProps } from './Label.types';

const StyledLabel = styled.label<{
  $backgroundColor: string;
  $disabled: boolean;
}>`
  display: inline-block;
  max-width: 100%;
  box-sizing: border-box;
  padding: 10px 16px;
  border-radius: 6px;
  background-color: ${({ $backgroundColor }) => $backgroundColor};
  color: white;
  font-size: 16px;
  overflow-wrap: anywhere;
  cursor: pointer;

  ${({ $disabled }) =>
    $disabled &&
    `
      background-color: #cccccc;
      color: #666666;
      cursor: not-allowed;
      pointer-events: none;
    `}

  @media (max-width: 600px) {
    width: 100%;
  }
`;

export const Label = ({
  text = 'Default Label',
  htmlFor,
  backgroundColor = '#2563eb',
  disabled = false,
}: LabelProps) => {
  return (
    <StyledLabel
      htmlFor={disabled ? undefined : htmlFor}
      aria-disabled={disabled}
      $backgroundColor={backgroundColor}
      $disabled={disabled}
    >
      {text}
    </StyledLabel>
  );
};
