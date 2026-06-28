'use client';

/* eslint-disable @typescript-eslint/no-explicit-any */
import InputLabelFormText from '@/shared/components/Texts/LabelText/InputLabelFormText';
import { inputStylesType } from '@/shared/types';
import { DefineInputStyles } from '@/shared/util';
import { useThemeStore } from '@/store';
import { TextField } from '@mui/material';
import { Control, Controller, FieldErrors } from 'react-hook-form';

interface Props {
  label?: string;
  disabled?: boolean;
  loading?: boolean;
  name: string;
  control: Control<any>;
  errors: FieldErrors;
  required?: boolean;
  placeholder?: string;
  inputStyle?: inputStylesType;
}

const DateTimeFormInput = ({
  name,
  label,
  disabled = false,
  loading = false,
  control,
  errors,
  required = true,
  placeholder,
  inputStyle = 'borderRadius',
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
          <TextField
            {...field}
            type="datetime-local"
            placeholder={placeholder}
            fullWidth
            size="small"
            disabled={disabled || loading}
            sx={DefineInputStyles(inputStyle, theme)}
            error={!!fieldError}
            helperText={fieldError ? (fieldError as any).message : ''}
            value={field.value ? field.value.substring(0, 16) : ''}
            onChange={(e) => {
              const value = e.target.value;

              field.onChange(value ? `${value}:00` : '');
            }}
          />
        )}
      />
    </div>
  );
};

export default DateTimeFormInput;
