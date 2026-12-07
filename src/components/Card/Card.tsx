import styled from 'styled-components';
import type { CardProps } from './Card.types';

const StyledCard = styled.article<{
  $backgroundColor: string;
  $disabled: boolean;
}>`
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 8px #00000020;
  width: 100%;
  max-width: 360px;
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

export const Card = ({
  backgroundColor = '#e0f2fe',
  disabled = false,
  title = 'Sample Card',
  description = 'A reusable card component.',
}: CardProps) => (
  <StyledCard
    data-testid="Card"
    aria-disabled={disabled}

    $backgroundColor={backgroundColor}
    $disabled={disabled}
  >
    <h3>{title}</h3>
    <p>{description}</p>
  </StyledCard>
);
