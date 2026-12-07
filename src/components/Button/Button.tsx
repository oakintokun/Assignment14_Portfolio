import styled from 'styled-components';
import type { ButtonProps } from './Button.types';

const StyledButton = styled.button<{
  $backgroundColor: string;
}>`
  background-color: ${({ $backgroundColor }) => $backgroundColor};
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  max-width: 100%;

  &:disabled {
    background-color: #cccccc;
    color: #666666;
    cursor: not-allowed;
  }

  @media (max-width: 600px) {
    width: 100%;
  }
`;

export const Button = ({
  text = 'Click Me',
  backgroundColor = '#2563eb',
  disabled = false,
  onClick,
}: ButtonProps) => {
  return (
    <StyledButton $backgroundColor={backgroundColor} disabled={disabled} onClick={onClick}>
      {text}
    </StyledButton>
  );
};
