'use client';

import { useFontAccessibilityStore } from '@/store';
import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  color?: string;
  size?: number;
  weight?: 200 | 400 | 500 | 600 | 700 | 800;
  title?: string;
}

const UnicColorText = ({
  children,
  color = '#000',
  size = 16,
  weight = 400,
  title = '',
}: Props) => {
  const { fontSizeLevel } = useFontAccessibilityStore();
  return (
    <p
      title={title}
      style={{
        fontSize: size + fontSizeLevel,
        fontWeight: weight,
        color: color,
      }}
    >
      {children}
    </p>
  );
};

export default UnicColorText;
