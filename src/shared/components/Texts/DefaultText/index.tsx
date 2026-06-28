'use client';

import { useFontAccessibilityStore } from '@/store';
import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  size?: number;
  weight?: 200 | 400 | 500 | 600 | 700 | 800;
  invertColor?: boolean;
  title?: string;
  errorText?: boolean;
  onlyWhite?: boolean;
}

const DefaultText = ({
  children,
  size = 16,
  weight = 400,
  invertColor = false,
  title = '',
  errorText = false,
  onlyWhite = false,
}: Props) => {
  const { fontSizeLevel } = useFontAccessibilityStore();
  return (
    <>
      {!onlyWhite ? (
        <>
          {!errorText ? (
            <p
              className={
                invertColor ? 'text-white dark:text-black' : 'dark:text-white'
              }
              title={title}
              style={{ fontSize: size + fontSizeLevel, fontWeight: weight }}
            >
              {children}
            </p>
          ) : (
            <p
              className={'text-red-500 dark:text-red-400'}
              title={title}
              style={{ fontSize: size + fontSizeLevel, fontWeight: weight }}
            >
              {children}
            </p>
          )}
        </>
      ) : (
        <p
          className={'text-white'}
          title={title}
          style={{ fontSize: size + fontSizeLevel, fontWeight: weight }}
        >
          {children}
        </p>
      )}
    </>
  );
};

export default DefaultText;
