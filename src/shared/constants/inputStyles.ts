import { APP_COLORS } from './colors';

export const APP_INPUT_STYLES = {
  default: {
    '& .MuiOutlinedInput-root': {
      borderRadius: '0px',
      cursor: 'text', // cursor padrão

      '& fieldset': {
        borderColor: APP_COLORS.public.light.border_green, // cor da borda padrão
      },
      '&:hover fieldset': {
        borderColor: APP_COLORS.public.light.border_green, // borda no hover
      },
      '&.Mui-focused fieldset': {
        borderColor: APP_COLORS.public.light.border_green, // borda ao focar
      },
      '&.Mui-disabled': {
        backgroundColor: '#eeeeee', // fundo quando desabilitado
        cursor: 'not-allowed', // cursor quando desativado
        '& fieldset': {
          borderColor: '#bdbdbd', // borda quando desabilitado
        },
        '& input': {
          cursor: 'not-allowed', // cursor para o texto interno
        },
      },
    },
  },
  defaultDark: {
    '& .MuiOutlinedInput-root': {
      borderRadius: '0px',
      cursor: 'text', // cursor padrão

      '& input': {
        color: '#ffffff', // cor do texto
      },

      '& fieldset': {
        borderColor: APP_COLORS.public.light.border_green, // cor da borda padrão
      },
      '&:hover fieldset': {
        borderColor: APP_COLORS.public.light.border_green, // borda no hover
      },
      '&.Mui-focused fieldset': {
        borderColor: APP_COLORS.public.light.border_green, // borda ao focar
      },
      '&.Mui-disabled': {
        backgroundColor: '#eeeeee', // fundo quando desabilitado
        cursor: 'not-allowed', // cursor quando desativado
        '& fieldset': {
          borderColor: '#bdbdbd', // borda quando desabilitado
        },
        '& input': {
          cursor: 'not-allowed', // cursor para o texto interno
        },
      },
    },
  },
  borderRadius: {
    '& .MuiOutlinedInput-root': {
      cursor: 'text', // cursor padrão

      '& fieldset': {
        borderColor: APP_COLORS.public.light.border_green, // cor da borda padrão
      },
      '&:hover fieldset': {
        borderColor: APP_COLORS.public.light.border_green, // borda no hover
      },
      '&.Mui-focused fieldset': {
        borderColor: APP_COLORS.public.light.border_green, // borda ao focar
      },
      '&.Mui-disabled': {
        backgroundColor: '#eeeeee', // fundo quando desabilitado
        cursor: 'not-allowed', // cursor quando desativado
        '& fieldset': {
          borderColor: '#bdbdbd', // borda quando desabilitado
        },
        '& input': {
          cursor: 'not-allowed', // cursor para o texto interno
        },
      },
    },
  },
  borderRadiusDark: {
    '& .MuiOutlinedInput-root': {
      cursor: 'text', // cursor padrão

      '& input': {
        color: '#ffffff', // cor do texto
      },

      '& fieldset': {
        borderColor: APP_COLORS.public.light.border_green, // cor da borda padrão
      },
      '&:hover fieldset': {
        borderColor: APP_COLORS.public.light.border_green, // borda no hover
      },
      '&.Mui-focused fieldset': {
        borderColor: APP_COLORS.public.light.border_green, // borda ao focar
      },
      '&.Mui-disabled': {
        backgroundColor: '#eeeeee', // fundo quando desabilitado
        cursor: 'not-allowed', // cursor quando desativado
        '& fieldset': {
          borderColor: '#bdbdbd', // borda quando desabilitado
        },
        '& input': {
          cursor: 'not-allowed', // cursor para o texto interno
        },
      },
    },
  },
};
