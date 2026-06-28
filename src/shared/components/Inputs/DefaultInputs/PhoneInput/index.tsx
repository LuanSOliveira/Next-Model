'use client';

import InputLabelFormText from '@/shared/components/Texts/LabelText/InputLabelFormText';
import { inputStylesType } from '@/shared/types';
import { DefineInputStyles } from '@/shared/util';
import { useThemeStore } from '@/store';
import { TextField } from '@mui/material';
import { PatternFormat } from 'react-number-format';

interface Props {
  label?: string;
  disabled?: boolean;
  loading?: boolean;
  required?: boolean;
  value: string;
  setValue: (value: string) => void;
  inputStyle?: inputStylesType;
  maxLength?: number;
}

const PhoneInput = ({
  label,
  disabled = false,
  loading = false,
  required = false,
  value,
  setValue,
  inputStyle = 'borderRadius',
  maxLength,
}: Props) => {
  const { theme } = useThemeStore();
  return (
    <div className="w-full">
      {label && <InputLabelFormText label={label} required={required} />}

      <PatternFormat
        value={value}
        onChange={(e) => setValue(e.target.value)}
        format="(##) #####-####"
        mask="_"
        placeholder="Informe o telefone"
        customInput={TextField}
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

export default PhoneInput;
