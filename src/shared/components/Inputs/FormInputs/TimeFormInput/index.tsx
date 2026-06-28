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

const TimeFormInput = ({
  name,
  label,
  disabled = false,
  loading = false,
  control,
  errors,
  required = true,
  placeholder = '00:00',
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
            placeholder={placeholder}
            title={field.value || ''}
            fullWidth
            type="time"
            size="small"
            disabled={disabled || loading}
            sx={DefineInputStyles(inputStyle, theme)}
            error={!!fieldError}
            helperText={fieldError ? (fieldError as any).message : ''}
            slotProps={{
              input: {
                inputProps: {
                  step: 60, // 1 minuto
                } as React.InputHTMLAttributes<HTMLInputElement>,
              },
            }}
          />
        )}
      />
    </div>
  );
};

export default TimeFormInput;
