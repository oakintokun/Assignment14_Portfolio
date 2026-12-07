export interface DropdownProps {
  backgroundColor?: string;
  disabled?: boolean;
  options?: string[];
  id?: string;
  value?: string;
  onChange?: (value: string) => void;
}
