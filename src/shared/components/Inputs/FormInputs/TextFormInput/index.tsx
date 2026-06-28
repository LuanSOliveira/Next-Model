'use client';
import InputLabelFormText from '@/shared/components/Texts/LabelText/InputLabelFormText';
import { inputStylesType } from '@/shared/types';
import { DefineInputStyles } from '@/shared/util';
import { useThemeStore } from '@/store';
/* eslint-disable @typescript-eslint/no-explicit-any */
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
  placeholder: string;
  inputStyle?: inputStylesType;
  maxLength?: number;
  uperCase?: boolean;
}

const TextFormInput = ({
  name,
  label,
  disabled = false,
  loading = false,
  control,
  errors,
  required = true,
  placeholder,
  inputStyle = 'borderRadius',
  maxLength,
  uperCase = false,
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
            placeholder={placeholder}
            title={field.value || ''}
            fullWidth
            size="small"
            disabled={disabled || loading}
            sx={DefineInputStyles(inputStyle, theme)}
            error={!!fieldError}
            helperText={fieldError ? (fieldError as any).message : ''}
            slotProps={
              maxLength ? { htmlInput: { maxLength: maxLength } } : undefined
            }
            onChange={(e) => {
              const value = e.target.value.toUpperCase();
              if (!uperCase) {
                field.onChange(e.target.value);
              } else {
                field.onChange(value);
              }
            }}
          />
        )}
      />
    </div>
  );
};

export default TextFormInput;
