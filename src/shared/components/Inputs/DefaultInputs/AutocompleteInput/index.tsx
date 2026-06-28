'use client';

import InputLabelFormText from '@/shared/components/Texts/LabelText/InputLabelFormText';
import { IAutocompleteOptions } from '@/shared/interfaces';
import { inputStylesType } from '@/shared/types';
import { DefineInputStyles } from '@/shared/util';
import { useThemeStore } from '@/store';
import { Autocomplete, TextField } from '@mui/material';
import { SyntheticEvent } from 'react';

interface Props {
  label?: string;
  options: IAutocompleteOptions[];
  value: IAutocompleteOptions | IAutocompleteOptions[] | null;
  onChange: (
    value: IAutocompleteOptions | IAutocompleteOptions[] | null,
  ) => void;
  inputValue?: string;
  onInputChange?: (value: string) => void;
  placeholder?: string;
  multiple?: boolean;
  loading?: boolean;
  disabled?: boolean;
  required?: boolean;
  inputStyle?: inputStylesType;
}

const AutocompleteInput = ({
  label,
  options,
  value,
  onChange,
  inputValue,
  onInputChange,
  placeholder = '',
  multiple = false,
  loading = false,
  disabled = false,
  required = false,
  inputStyle = 'borderRadius',
}: Props) => {
  const { theme } = useThemeStore();
  return (
    <div className="w-full">
      {label && <InputLabelFormText label={label} required={required} />}
      {!onInputChange ? (
        <Autocomplete
          multiple={multiple}
          options={options}
          noOptionsText={'Nenhum item encontrado'}
          getOptionLabel={(option) => option.label}
          value={value}
          onChange={(_: SyntheticEvent, newValue) => onChange(newValue)}
          loading={loading}
          disabled={disabled}
          size="small"
          fullWidth
          renderInput={(params) => (
            <TextField {...params} placeholder={placeholder} />
          )}
          sx={DefineInputStyles(inputStyle, theme)}
        />
      ) : (
        <Autocomplete
          multiple={multiple}
          options={options}
          noOptionsText={'Nenhum item encontrado'}
          getOptionLabel={(option) => option.label}
          value={value}
          onChange={(_: SyntheticEvent, newValue) => onChange(newValue)}
          inputValue={inputValue ?? ''}
          onInputChange={(_, newInput) => onInputChange?.(newInput)}
          loading={loading}
          disabled={disabled}
          size="small"
          fullWidth
          renderInput={(params) => (
            <TextField {...params} placeholder={placeholder} />
          )}
          sx={DefineInputStyles(inputStyle, theme)}
        />
      )}
    </div>
  );
};

export default AutocompleteInput;
