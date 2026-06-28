'use client';

import { useFontAccessibilityStore } from '@/store';
import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  size?: number;
  weight?: 200 | 400 | 500 | 600 | 700 | 800;
  invertColor?: boolean;
}

const EmptyListText = ({
  children,
  size = 16,
  weight = 400,
  invertColor = false,
}: Props) => {
  const { fontSizeLevel } = useFontAccessibilityStore();
  return (
    <p
      className={
        invertColor ? 'dark:text-black' : 'text-gray-500 dark:text-white'
      }
      style={{ fontSize: size + fontSizeLevel, fontWeight: weight }}
    >
      {children}
    </p>
  );
};

export default EmptyListText;
