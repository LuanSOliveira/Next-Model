import { IButtonColors } from '@/shared/interfaces';
import { useFontAccessibilityStore } from '@/store';
import { Button } from '@mui/material';
import { ReactNode } from 'react';

interface Props {
  text: string;
  loading?: boolean;
  onClick: () => void;
  colors?: IButtonColors;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  fullWidth?: boolean;
  disabled?: boolean;
  variant?: 'contained' | 'outlined';
}

const ActionButton = ({
  text,
  loading = false,
  onClick,
  colors = {
    default: '#008241',
    hover: '#02753c',
    font: '#fff',
    hoverOutlined: '#7abe829b',
  },
  startIcon,
  endIcon,
  fullWidth = true,
  disabled = false,
  variant = 'contained',
}: Props) => {
  const { fontSizeLevel } = useFontAccessibilityStore();
  return (
    <Button
      variant={variant}
      startIcon={startIcon}
      endIcon={endIcon}
      loading={loading}
      disabled={disabled}
      fullWidth={fullWidth}
      sx={{
        backgroundColor: variant === 'contained' ? colors.default : '',
        color: variant === 'contained' ? colors.font : colors.default,
        borderColor: variant === 'contained' ? '' : colors.default,
        textTransform: 'none',
        fontSize: 15 + fontSizeLevel,
        fontWeight: '500',
        '&:hover': {
          backgroundColor:
            variant === 'contained' ? colors.hover : colors.hoverOutlined,
        },
      }}
      onClick={onClick}
    >
      {text}
    </Button>
  );
};

export default ActionButton;
