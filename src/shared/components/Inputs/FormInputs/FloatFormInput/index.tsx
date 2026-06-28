'use client';
import InputLabelFormText from '@/shared/components/Texts/LabelText/InputLabelFormText';
import { inputStylesType } from '@/shared/types';
import { DefineInputStyles } from '@/shared/util';
import { useThemeStore } from '@/store';
import { TextField } from '@mui/material';
import { Control, Controller, FieldErrors } from 'react-hook-form';
import { NumericFormat } from 'react-number-format';

/* eslint-disable @typescript-eslint/no-explicit-any */
interface Props {
  label?: string;
  disabled?: boolean;
  loading?: boolean;
  name: string;
  control: Control<any>;
  errors: FieldErrors;
  required?: boolean;
  placeholder: string;
  prefix?: string;
  inputStyle?: inputStylesType;
  maxLength?: number;
  decimal?: number;
}

const FloatFormInput = ({
  name,
  label,
  disabled = false,
  loading = false,
  control,
  errors,
  required = true,
  placeholder,
  prefix,
  inputStyle = 'borderRadius',
  maxLength,
  decimal = 1,
}: Props) => {
  const fieldError = errors[name];
  const { theme } = useThemeStore();
  return (
    <div>
      {label && <InputLabelFormText label={label} required={required} />}
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <NumericFormat
            {...field}
            customInput={TextField}
            placeholder={placeholder}
            title={field.value || ''}
            fullWidth
            size="small"
            disabled={disabled || loading}
            sx={DefineInputStyles(inputStyle, theme)}
            error={!!fieldError}
            helperText={fieldError ? (fieldError as any).message : ''}
            allowNegative={false}
            allowLeadingZeros={false}
            decimalScale={decimal}
            prefix={prefix}
            value={field.value ?? ''}
            onValueChange={(values) => {
              field.onChange(values.floatValue ?? '');
            }}
            isAllowed={(values) => {
              if (maxLength === undefined) return true;
              return values.value.length <= maxLength;
            }}
          />
        )}
      />
    </div>
  );
};

export default FloatFormInput;
