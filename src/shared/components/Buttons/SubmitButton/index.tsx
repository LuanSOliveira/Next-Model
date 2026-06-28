import { useFontAccessibilityStore } from '@/store';
import { Button } from '@mui/material';

interface Props {
  text: string;
  loading: boolean;
}

const SubmitButton = ({ loading, text }: Props) => {
  const { fontSizeLevel } = useFontAccessibilityStore();
  return (
    <Button
      variant="contained"
      type="submit"
      loading={loading}
      sx={{
        borderRadius: '0px',
        backgroundColor: '#008241',
        color: '#fff',
        textTransform: 'none',
        fontSize: 15 + fontSizeLevel,
        fontWeight: '500',
        '&:hover': {
          backgroundColor: '#02753c',
        },
      }}
    >
      {text}
    </Button>
  );
};

export default SubmitButton;
