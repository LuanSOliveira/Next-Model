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
  startName: string;
  endName: string;
  control: Control<any>;
  errors: FieldErrors;
  required?: boolean;
  placeholder: string;
  inputStyle?: inputStylesType;
}

const RangeDateFormInput = ({
  startName,
  endName,
  label,
  disabled = false,
  loading = false,
  control,
  errors,
  required = true,
  placeholder,
  inputStyle = 'borderRadius',
}: Props) => {
  const StartFieldError = errors[startName];
  const EndFieldError = errors[startName];
  const { theme } = useThemeStore();
  return (
    <div className="w-full flex gap-1">
      <div className="w-full">
        {label && <InputLabelFormText label={label} required={required} />}
        <Controller
          name={startName}
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              placeholder={placeholder}
              title={field.value || ''}
              fullWidth
              type="date"
              size="small"
              disabled={disabled || loading}
              sx={DefineInputStyles(inputStyle, theme)}
              error={!!StartFieldError}
              helperText={
                StartFieldError ? (StartFieldError as any).message : ''
              }
            />
          )}
        />
      </div>
      <span className="mt-2">-</span>
      <div className="w-full">
        {label && <InputLabelFormText label={label} required={required} />}
        <Controller
          name={endName}
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              placeholder={placeholder}
              title={field.value || ''}
              fullWidth
              type="date"
              size="small"
              disabled={disabled || loading}
              sx={DefineInputStyles(inputStyle, theme)}
              error={!!EndFieldError}
              helperText={EndFieldError ? (EndFieldError as any).message : ''}
            />
          )}
        />
      </div>
    </div>
  );
};

export default RangeDateFormInput;
