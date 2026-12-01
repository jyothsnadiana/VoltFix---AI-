import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#00E5FF',
      dark: '#00B4D8',
      light: '#79E0EE',
      contrastText: '#060A17'
    },
    secondary: {
      main: '#00FF87',
      dark: '#00C868',
      light: '#5CFFB0',
      contrastText: '#060A17'
    },
    background: {
      default: '#060A17',
      paper: '#111A2E'
    },
    text: {
      primary: '#F8F9FA',
      secondary: '#94A3B8'
    },
    error: {
      main: '#FF4D4D',
      light: '#FF7676'
    },
    warning: {
      main: '#FFB800',
      light: '#FFCC00'
    },
    info: {
      main: '#00E5FF'
    },
    success: {
      main: '#00FF87'
    }
  },
  typography: {
    fontFamily: ['Inter', 'Outfit', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'].join(','),
    h1: { fontFamily: 'Outfit', fontWeight: 800, color: '#F8F9FA' },
    h2: { fontFamily: 'Outfit', fontWeight: 700, color: '#F8F9FA' },
    h3: { fontFamily: 'Outfit', fontWeight: 700, color: '#F8F9FA' },
    h4: { fontFamily: 'Outfit', fontWeight: 600, color: '#F8F9FA' },
    h5: { fontFamily: 'Outfit', fontWeight: 600, color: '#F8F9FA' },
    h6: { fontFamily: 'Outfit', fontWeight: 600, color: '#F8F9FA' },
    button: { textTransform: 'none', fontWeight: 600 }
  },
  shape: {
    borderRadius: 12
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#060A17',
          color: '#F8F9FA',
          scrollbarColor: 'rgba(0, 255, 135, 0.3) #060A17',
          '&::-webkit-scrollbar': {
            width: '8px',
            height: '8px'
          },
          '&::-webkit-scrollbar-track': {
            background: '#060A17'
          },
          '&::-webkit-scrollbar-thumb': {
            background: 'rgba(0, 255, 135, 0.3)',
            borderRadius: '4px',
            '&:hover': {
              background: 'rgba(0, 255, 135, 0.6)'
            }
          }
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: '10px 24px',
          fontSize: '0.95rem',
          transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: 'none'
        },
        containedSecondary: {
          backgroundColor: '#00FF87',
          color: '#060A17',
          fontWeight: 700,
          '&:hover': {
            backgroundColor: '#00E676',
            boxShadow: '0 0 20px rgba(0, 255, 135, 0.4)',
            transform: 'translateY(-2px)'
          }
        },
        containedPrimary: {
          backgroundColor: 'rgba(0, 229, 255, 0.15)',
          color: '#00E5FF',
          border: '1px solid rgba(0, 229, 255, 0.4)',
          fontWeight: 600,
          '&:hover': {
            backgroundColor: 'rgba(0, 229, 255, 0.25)',
            borderColor: '#00E5FF',
            boxShadow: '0 0 15px rgba(0, 229, 255, 0.3)',
            transform: 'translateY(-2px)'
          }
        },
        outlinedSecondary: {
          borderColor: '#00FF87',
          color: '#00FF87',
          '&:hover': {
            borderColor: '#00FF87',
            backgroundColor: 'rgba(0, 255, 135, 0.08)'
          }
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(17, 26, 46, 0.85)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(0, 255, 135, 0.15)',
          borderRadius: 16,
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.4)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
          '&:hover': {
            borderColor: 'rgba(0, 255, 135, 0.35)',
            boxShadow: '0 12px 40px 0 rgba(0, 255, 135, 0.15)'
          }
        }
      }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'rgba(11, 19, 43, 0.6)',
            borderRadius: 10,
            '& fieldset': {
              borderColor: 'rgba(255, 255, 255, 0.12)'
            },
            '&:hover fieldset': {
              borderColor: 'rgba(0, 255, 135, 0.4)'
            },
            '&.Mui-focused fieldset': {
              borderColor: '#00FF87',
              boxShadow: '0 0 10px rgba(0, 255, 135, 0.2)'
            }
          }
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none'
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8
        }
      }
    }
  }
});

export default theme;
