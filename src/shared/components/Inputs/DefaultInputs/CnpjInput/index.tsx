'use client';

import InputLabelFormText from '@/shared/components/Texts/LabelText/InputLabelFormText';
import { APP_INPUT_STYLES } from '@/shared/constants';
import { TextField } from '@mui/material';
import { PatternFormat } from 'react-number-format';

interface Props {
  label?: string;
  disabled?: boolean;
  loading?: boolean;
  required?: boolean;
  value: string;
  setValue: (value: string) => void;
}

const CnpjInput = ({
  label,
  disabled = false,
  loading = false,
  required = false,
  value,
  setValue,
}: Props) => {
  return (
    <div className="w-full">
      {label && <InputLabelFormText label={label} required={required} />}

      <PatternFormat
        value={value}
        onChange={(e) => setValue(e.target.value)}
        format="##.###.###/####-##"
        mask="_"
        placeholder="Informe o CNPJ"
        customInput={TextField}
        fullWidth
        size="small"
        disabled={disabled || loading}
        sx={APP_INPUT_STYLES.borderRadius}
      />
    </div>
  );
};

export default CnpjInput;
