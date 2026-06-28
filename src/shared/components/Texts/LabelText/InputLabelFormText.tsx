'use client';

import { useFontAccessibilityStore } from '@/store';

interface Props {
  label: string;
  required?: boolean;
  fontWeight?: number;
}

const InputLabelFormText = ({
  label,
  required = true,
  fontWeight = 500,
}: Props) => {
  const { fontSizeLevel } = useFontAccessibilityStore();
  return (
    <div className="flex gap-1">
      <p
        className="dark:text-white"
        style={{ fontSize: 16 + fontSizeLevel, fontWeight: fontWeight }}
      >
        {label}
      </p>
      {required && (
        <span
          className="text-red-700 dark:text-red-500"
          style={{ fontSize: 16 + fontSizeLevel, fontWeight: fontWeight }}
        >
          *
        </span>
      )}
    </div>
  );
};

export default InputLabelFormText;
