'use client';

import InputLabelFormText from '@/shared/components/Texts/LabelText/InputLabelFormText';
import { inputStylesType } from '@/shared/types';
import { DefineInputStyles } from '@/shared/util';
import { useThemeStore } from '@/store';
import { TextField } from '@mui/material';

interface Props {
  label?: string;
  disabled?: boolean;
  loading?: boolean;
  required?: boolean;
  value: string;
  setValue: (value: string) => void;
  placeholder: string;
  maxLength?: number;
  inputStyle?: inputStylesType;
}

const AreaInput = ({
  label,
  disabled = false,
  loading = false,
  required = false,
  value,
  setValue,
  placeholder,
  maxLength,
  inputStyle = 'borderRadius',
}: Props) => {
  const { theme } = useThemeStore();
  return (
    <div className="w-full">
      {label && <InputLabelFormText label={label} required={required} />}
      <TextField
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        multiline
        rows={4}
        fullWidth
        size="small"
        disabled={disabled || loading}
        sx={DefineInputStyles(inputStyle, theme)}
        slotProps={
          maxLength ? { htmlInput: { maxLength: maxLength } } : undefined
        }
      />
      {maxLength && (
        <div className="w-full text-gray-400 text-sm flex justify-end">
          <p>
            {value.length}/{maxLength}
          </p>
        </div>
      )}
    </div>
  );
};

export default AreaInput;
