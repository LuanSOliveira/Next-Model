'use client';

import { HourglassEmptyOutlined } from '@mui/icons-material';
import { IconButton } from '@mui/material';
import { ReactNode } from 'react';

interface Props {
  title: string;
  onClick: () => void;
  icon: ReactNode;
  disabled?: boolean;
  loading?: boolean;
  secondaryColor?: boolean;
}

const ActionIconButton = ({
  icon,
  onClick,
  title,
  disabled = false,
  loading = false,
  secondaryColor = false,
}: Props) => {
  return (
    <IconButton
      title={!loading ? title : 'Aguarde...'}
      onClick={!disabled ? onClick : () => null}
      sx={{
        backgroundColor: !disabled
          ? !secondaryColor
            ? '#26BB37'
            : '#008241'
          : '#BDBDBE',
        cursor: !disabled ? 'pointer' : 'not-allowed',
        paddingY: 0.4,
        borderRadius: 1,
        color: 'white',
        '&:hover': {
          backgroundColor: !disabled
            ? !secondaryColor
              ? '#21a331'
              : '#02753c'
            : '#BDBDBE',
        },
      }}
    >
      {!loading ? icon : <HourglassEmptyOutlined />}
      {/* {!loading ? icon : <CircularProgress color="inherit" size="25px" />} */}
    </IconButton>
  );
};

export default ActionIconButton;
