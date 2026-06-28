'use client';

/* eslint-disable @typescript-eslint/no-explicit-any */
import { IconButton, InputAdornment, TextField } from '@mui/material';
import { useState } from 'react';
import { type Control, Controller, type FieldErrors } from 'react-hook-form';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import InputLabelText from '@/shared/components/Texts/LabelText/InputLabelText';
import { useFontAccessibilityStore } from '@/store';

interface Props {
  name: string; //nome de registro do schema
  label?: string;
  control: Control<any>;
  errors: FieldErrors;
  required?: boolean;
  placeholder?: string;
}

const LoginPasswordInput = ({
  name,
  label,
  control,
  errors,
  required = true,
  placeholder,
}: Props) => {
  const fieldError = errors[name];
  const [showPassword, setShowPassword] = useState(false);
  const { fontSizeLevel } = useFontAccessibilityStore();

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault();
  };

  return (
    <div className="text-left">
      {label && <InputLabelText label={label} required={required} />}
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type={showPassword ? 'text' : 'password'}
            placeholder={placeholder ? placeholder : 'Digite'}
            fullWidth
            error={!!fieldError}
            helperText={fieldError ? (fieldError as any).message : ''}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label={
                        showPassword
                          ? 'hide the password'
                          : 'display the password'
                      }
                      onClick={handleClickShowPassword}
                      onMouseDown={handleMouseDownPassword}
                      onMouseUp={handleMouseUpPassword}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                fontSize: 16 + fontSizeLevel,
                borderRadius: '19px',
                backgroundColor: '#f3f4f6',
                '& fieldset': {
                  borderColor: '#008241',
                },
                '&:hover fieldset': {
                  borderColor: '#008241',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#008241',
                },
              },
            }}
          />
        )}
      />
    </div>
  );
};

export default LoginPasswordInput;
