'use client';

import InputLabelFormText from '@/shared/components/Texts/LabelText/InputLabelFormText';
import { inputStylesType } from '@/shared/types';
import { DefineInputStyles } from '@/shared/util';
import { useThemeStore } from '@/store';
import { TextField } from '@mui/material';
import { NumericFormat } from 'react-number-format';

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
  prefix?: string;
}

const IntegerInput = ({
  label,
  disabled = false,
  loading = false,
  required = false,
  value,
  setValue,
  placeholder,
  inputStyle = 'borderRadius',
  maxLength,
  prefix,
}: Props) => {
  const { theme } = useThemeStore();
  return (
    <div className="w-full">
      {label && <InputLabelFormText label={label} required={required} />}
      <NumericFormat
        customInput={TextField}
        placeholder={placeholder}
        fullWidth
        size="small"
        disabled={disabled || loading}
        sx={DefineInputStyles(inputStyle, theme)}
        allowNegative={false}
        allowLeadingZeros={false}
        decimalScale={0}
        prefix={prefix}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        isAllowed={(values) => {
          if (maxLength === undefined) return true;
          return values.value.length <= maxLength;
        }}
      />
    </div>
  );
};

export default IntegerInput;
