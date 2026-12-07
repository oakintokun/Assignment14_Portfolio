import styled from 'styled-components';
import type { ImgProps } from './Img.types';

const StyledImg = styled.img<{
  $backgroundColor: string;
  $disabled: boolean;
}>`
  display: block;
  width: 100%;
  max-width: 400px;
  height: auto;
  border-radius: 8px;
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

export const Img = ({
  backgroundColor = '#e0f2fe',
  disabled = false,
  src = 'https://placehold.co/400x240',
  alt = 'Sample image',
  ...props
}: ImgProps) => (
  <StyledImg
    {...props}
    data-testid="Img"
    src={src}
    alt={alt}
    aria-disabled={disabled}
    $backgroundColor={backgroundColor}
    $disabled={disabled}
  />
);
