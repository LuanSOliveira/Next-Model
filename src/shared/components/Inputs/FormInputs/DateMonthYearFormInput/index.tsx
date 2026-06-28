'use client';
/* eslint-disable @typescript-eslint/no-explicit-any */
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import InputLabelFormText from '@/shared/components/Texts/LabelText/InputLabelFormText';
import { Control, Controller, FieldErrors } from 'react-hook-form';
import { parseISO, isValid, format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { APP_COLORS } from '@/shared/constants';

interface Props {
  label?: string;
  disabled?: boolean;
  loading?: boolean;
  name: string;
  control: Control<any>;
  errors: FieldErrors;
  required?: boolean;
  placeholder?: string;
}

const MonthYearFormInput = ({
  name,
  label,
  disabled = false,
  loading = false,
  control,
  errors,
  required = true,
}: Props) => {
  const fieldError = errors[name];

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ptBR}>
      <div>
        {label && <InputLabelFormText label={label} required={required} />}
        <Controller
          name={name}
          control={control}
          render={({ field: { onChange, value } }) => (
            <DatePicker
              sx={{
                '& .MuiPickersOutlinedInput-root': {
                  '& .MuiPickersOutlinedInput-notchedOutline': {
                    borderColor: APP_COLORS.public.light.border_green,
                  },

                  '&:hover .MuiPickersOutlinedInput-notchedOutline': {
                    borderColor: APP_COLORS.public.light.border_green,
                  },

                  '&.Mui-focused .MuiPickersOutlinedInput-notchedOutline': {
                    borderColor: APP_COLORS.public.light.border_green,
                    borderWidth: 2,
                  },
                },
              }}
              value={value ? parseISO(`${value}-01`) : null}
              onChange={(newValue: Date | null) => {
                if (newValue && isValid(newValue)) {
                  onChange(format(newValue, 'yyyy-MM'));
                } else {
                  onChange(null);
                }
              }}
              views={['month', 'year']}
              openTo="month"
              format="MM/yyyy"
              disabled={disabled || loading}
              slotProps={{
                textField: {
                  fullWidth: true,
                  size: 'small',
                  placeholder: 'MM/AAAA',
                  error: !!fieldError,
                  helperText: fieldError ? (fieldError as any).message : '',
                },
              }}
            />
          )}
        />
      </div>
    </LocalizationProvider>
  );
};

export default MonthYearFormInput;
