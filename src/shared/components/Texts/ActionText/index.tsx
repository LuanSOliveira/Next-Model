'use client';

import { useFontAccessibilityStore } from '@/store';
import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  size?: number;
  weight?: 200 | 400 | 500 | 600 | 700 | 800;
  invertColor?: boolean;
  onClick: () => void;
}

const ActionText = ({
  children,
  size = 16,
  weight = 400,
  invertColor = false,
  onClick,
}: Props) => {
  const { fontSizeLevel } = useFontAccessibilityStore();
  return (
    <p
      className={
        invertColor
          ? 'text-white dark:text-black cursor-pointer'
          : 'dark:text-white cursor-pointer'
      }
      style={{ fontSize: size + fontSizeLevel, fontWeight: weight }}
      onClick={onClick}
    >
      {children}
    </p>
  );
};

export default ActionText;
