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
}

const NoLetterFormInput = ({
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
}: Props) => {
  const fieldError = errors[name];

  // Regex para permitir apenas números e caracteres especiais (excluindo letras)
  const filterInput = (value: string) => value.replace(/[A-Za-z\s]/g, '');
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
              const filteredValue = filterInput(e.target.value);
              field.onChange(filteredValue);
            }}
            value={field.value ?? ''}
          />
        )}
      />
    </div>
  );
};

export default NoLetterFormInput;
