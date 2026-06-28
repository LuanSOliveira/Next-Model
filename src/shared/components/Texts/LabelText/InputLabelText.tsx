'use client';

import { useFontAccessibilityStore } from '@/store';

interface Props {
  label: string;
  required?: boolean;
}

const InputLabelText = ({ label, required = true }: Props) => {
  const { fontSizeLevel } = useFontAccessibilityStore();
  return (
    <p
      className="font-light"
      style={{ fontSize: 15 + fontSizeLevel }}
    >{`${label}${required ? '*' : ''}`}</p>
  );
};

export default InputLabelText;
