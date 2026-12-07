import styled from 'styled-components';
import type { TextProps } from './Text.types';

const StyledText = styled.p<{
  $backgroundColor: string;
  $color: string;
  $fontSize: string;
  $disabled: boolean;
}>`
  background-color: ${({ $backgroundColor, $disabled }) =>
    $disabled ? '#cccccc' : $backgroundColor};

  color: ${({ $color, $disabled }) => ($disabled ? '#666666' : $color)};

  font-size: ${({ $fontSize }) => $fontSize};
  padding: 12px;
  border-radius: 6px;
  max-width: 100%;
  overflow-wrap: anywhere;
  box-sizing: border-box;

  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'auto')};

  @media (max-width: 600px) {
    font-size: 14px;
  }
`;

export const Text = ({
  text = 'This is a text component',
  backgroundColor = '#e0f2fe',
  color = '#111827',
  fontSize = '16px',
  disabled = false,
}: TextProps) => {
  return (
    <StyledText
      $backgroundColor={backgroundColor}
      $color={color}
      $fontSize={fontSize}
      $disabled={disabled}
      aria-disabled={disabled}
    >
      {text}
    </StyledText>
  );
};
