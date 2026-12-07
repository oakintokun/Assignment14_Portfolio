import styled from 'styled-components';
import type { HeroImageProps } from './HeroImage.types';

const StyledHeroImage = styled.section<{
  $backgroundColor: string;
  $disabled: boolean;
}>`
  padding: 64px 24px;
  min-height: 220px;
  text-align: center;
  background-size: cover;
  border-radius: 12px;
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

export const HeroImage = ({
  backgroundColor = '#e0f2fe',
  disabled = false,
  title = 'Welcome to My Portfolio',
  children,
  className,
}: HeroImageProps) => (
  <StyledHeroImage
    data-testid="HeroImage"
    className={className}
    aria-disabled={disabled}
    aria-label="Hero image"
    $backgroundColor={backgroundColor}
    $disabled={disabled}
  >
    {children ?? title}
  </StyledHeroImage>
);
