'use client';

import { useFontAccessibilityStore } from '@/store';
import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  size?: number;
  weight?: 400 | 500 | 600 | 700 | 800;
  invertColor?: boolean;
}

const TitleText = ({
  children,
  size = 24,
  weight = 500,
  invertColor = false,
}: Props) => {
  const { fontSizeLevel } = useFontAccessibilityStore();
  return (
    <h2
      className={invertColor ? 'text-white dark:text-black' : 'dark:text-white'}
      style={{ fontSize: size + fontSizeLevel, fontWeight: weight }}
    >
      {children}
    </h2>
  );
};

export default TitleText;
