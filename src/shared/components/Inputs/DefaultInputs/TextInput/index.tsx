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
  inputStyle?: inputStylesType;
  maxLength?: number;
}

const TextInput = ({
  label,
  disabled = false,
  loading = false,
  required = false,
  value,
  setValue,
  placeholder,
  inputStyle = 'borderRadius',
  maxLength,
}: Props) => {
  const { theme } = useThemeStore();
  return (
    <div className="w-full">
      {label && <InputLabelFormText label={label} required={required} />}
      <TextField
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        fullWidth
        size="small"
        disabled={disabled || loading}
        sx={DefineInputStyles(inputStyle, theme)}
        slotProps={
          maxLength ? { htmlInput: { maxLength: maxLength } } : undefined
        }
      />
    </div>
  );
};

export default TextInput;
