'use client';

import { useFontAccessibilityStore, useThemeStore } from '@/store';
import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  formId: number;
  selectedForm: number;
  setSelectedForm: (value: number) => void;
  size?: number;
  weight?: 200 | 400 | 500 | 600 | 700 | 800;
  disabled?: boolean;
}

const FormNavigateText = ({
  children,
  formId,
  selectedForm,
  setSelectedForm,
  size = 16,
  weight = 500,
  disabled = false,
}: Props) => {
  const { fontSizeLevel } = useFontAccessibilityStore();
  const { theme } = useThemeStore();
  const styledFormNavigateFont = (formId: number, selectedForm: number) => {
    if (selectedForm < formId) {
      return theme === 'light' ? '#000' : '#fff';
    } else if (selectedForm === formId) {
      return '#26BB37';
    } else {
      return '#BDBDBE';
    }
  };

  return (
    <p
      style={{
        fontSize: size + fontSizeLevel,
        color: !disabled
          ? styledFormNavigateFont(formId, selectedForm)
          : '#BDBDBE',
        fontWeight: weight,
        cursor: !disabled ? 'pointer' : 'not-allowed',
      }}
      onClick={() => (!disabled ? setSelectedForm(formId) : null)}
    >
      {children}
    </p>
  );
};

export default FormNavigateText;
