'use client';

import { useFontAccessibilityStore } from '@/store';
import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  invertColor?: boolean;
}

const DefaultHeaderText = ({ children, invertColor }: Props) => {
  const { fontSizeLevel } = useFontAccessibilityStore();
  return (
    <h2
      className={invertColor ? 'text-white dark:text-black' : 'dark:text-white'}
      style={{ fontSize: 16 + fontSizeLevel }}
    >
      {children}
    </h2>
  );
};

export default DefaultHeaderText;
