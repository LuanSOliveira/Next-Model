'use client';

import { useFontAccessibilityStore } from '@/store';
import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  boldText?: boolean;
}

const DefaultFooterText = ({ children, boldText = false }: Props) => {
  const { fontSizeLevel } = useFontAccessibilityStore();
  return (
    <p
      style={{ fontSize: 14 + fontSizeLevel, fontWeight: boldText ? 700 : 300 }}
    >
      {children}
    </p>
  );
};

export default DefaultFooterText;
