'use client';

import InputLabelFormText from '@/shared/components/Texts/LabelText/InputLabelFormText';
/* eslint-disable @typescript-eslint/no-explicit-any */
import { IAutocompleteOptions } from '@/shared/interfaces';
import { inputStylesType } from '@/shared/types';
import { DefineInputStyles } from '@/shared/util';
import { useThemeStore } from '@/store';
import { Autocomplete, TextField } from '@mui/material';
import { Control, Controller, FieldErrors } from 'react-hook-form';

interface Props {
  name: string;
  label?: string;
  control: Control<any>;
  optionList: IAutocompleteOptions[];
  errors: FieldErrors;
  required?: boolean;
  inputStyle?: inputStylesType;
  loading?: boolean;
  disabled?: boolean;
  placeholder?: string;
  onInputValueChange: (value: string) => void;
}

const AutocompleteFilterFormInput = ({
  name,
  label,
  control,
  optionList,
  errors,
  required = true,
  loading = false,
  disabled = false,
  inputStyle = 'borderRadius',
  placeholder = 'Selecione',
  onInputValueChange,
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
          <Autocomplete
            {...field}
            options={optionList}
            noOptionsText="Nenhum item encontrado"
            getOptionLabel={(option) => option.label}
            value={field.value ?? null}
            // captura valor selecionado
            onChange={(_, value) =>
              value !== null
                ? field.onChange(value)
                : field.onChange({ label: '', value: '' })
            }
            // captura texto digitado
            onInputChange={(_, inputValue) => {
              onInputValueChange?.(inputValue);
            }}
            sx={DefineInputStyles(inputStyle, theme)}
            loading={loading}
            disabled={disabled}
            size="small"
            fullWidth
            renderInput={(params) => (
              <TextField
                {...params}
                error={!!fieldError}
                title={field.value?.label || ''}
                placeholder={placeholder}
                helperText={
                  fieldError
                    ? (fieldError as any)?.label?.message
                      ? (fieldError as any).label.message
                      : (fieldError as any).message
                    : ''
                }
              />
            )}
          />
        )}
      />
    </div>
  );
};

export default AutocompleteFilterFormInput;
