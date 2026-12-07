import styled from 'styled-components';
import type { RadioButtonProps } from './RadioButton.types';

const StyledRadioButton = styled.input<{
  $backgroundColor: string;
  $disabled: boolean;
}>`
  width: 20px;
  height: 20px;
  accent-color: #2563eb;
  box-sizing: border-box;

  background-color: ${({ $backgroundColor, $disabled }) =>
    $disabled ? '#cccccc' : $backgroundColor};

  color: ${({ $disabled }) => ($disabled ? '#666666' : '#111827')};

  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};

  @media (max-width: 600px) {
    max-width: 100%;
    font-size: 14px;
  }
`;

export const RadioButton = ({
  backgroundColor = '#e0f2fe',
  disabled = false,
  label = 'Select option',
  checked = false,
  name,
  value,
  onChange,
}: RadioButtonProps) => (
  <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
    <StyledRadioButton
      data-testid="RadioButton"
      type="radio"
      name={name}
      value={value}
      checked={checked}
      disabled={disabled}
      onChange={onChange}
      readOnly={!onChange}
      $backgroundColor={backgroundColor}
      $disabled={disabled}
    />
    {label}
  </label>
);
