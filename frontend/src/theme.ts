import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    primary: { main: '#d92f79', light: '#f36aa5', dark: '#a91d59', contrastText: '#ffffff' },
    secondary: { main: '#39244f', light: '#68547a', dark: '#241632', contrastText: '#ffffff' },
    background: { default: '#fff9fc', paper: '#ffffff' },
    text: { primary: '#2e1c3e', secondary: '#695c70' },
    divider: '#f0dce8',
    success: { main: '#16856b' },
  },
  shape: { borderRadius: 20 },
  typography: {
    fontFamily: '"Plus Jakarta Sans", "Segoe UI", Arial, sans-serif',
    h1: { fontWeight: 800, fontSize: 'clamp(2.7rem, 6vw, 5.5rem)', lineHeight: 1.06, letterSpacing: '-0.055em' },
    h2: { fontWeight: 800, fontSize: 'clamp(2rem, 3.5vw, 3.4rem)', lineHeight: 1.15, letterSpacing: '-0.045em' },
    h3: { fontWeight: 800, fontSize: '2rem', lineHeight: 1.2, letterSpacing: '-0.035em' },
    h4: { fontWeight: 800, fontSize: '1.5rem', lineHeight: 1.2, letterSpacing: '-0.025em' },
    h5: { fontWeight: 700, fontSize: '1.2rem' },
    body1: { fontSize: '1rem', lineHeight: 1.65 },
    body2: { fontSize: '0.9rem', lineHeight: 1.55 },
    button: { textTransform: 'none', fontWeight: 800, letterSpacing: '-0.01em' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: '#fff9fc' },
        '::selection': { backgroundColor: '#f9bbd6', color: '#2e1c3e' },
      },
    },
    MuiContainer: { defaultProps: { maxWidth: 'lg' } },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, padding: '10px 22px', minHeight: 44 },
        sizeLarge: { padding: '14px 28px', fontSize: '1rem' },
        outlined: { borderWidth: 1.5, '&:hover': { borderWidth: 1.5 } },
      },
    },
    MuiCard: {
      defaultProps: { variant: 'outlined' },
      styleOverrides: {
        root: { borderColor: '#f0dce8', borderRadius: 24, boxShadow: '0 14px 40px rgba(57, 36, 79, 0.045)' },
      },
    },
    MuiCardContent: { styleOverrides: { root: { padding: 28, '&:last-child': { paddingBottom: 28 } } } },
    MuiPaper: { styleOverrides: { outlined: { borderColor: '#f0dce8' } } },
    MuiTextField: { defaultProps: { fullWidth: true } },
    MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 14, backgroundColor: '#fff' } } },
    MuiChip: { styleOverrides: { root: { fontWeight: 700, borderRadius: 999 } } },
    MuiAccordion: {
      styleOverrides: {
        root: {
          borderRadius: '16px !important',
          marginBottom: 10,
          overflow: 'hidden',
          '&:before': { display: 'none' },
        },
      },
    },
    MuiTabs: { styleOverrides: { indicator: { height: 4, borderRadius: 4 } } },
    MuiButtonBase: {
      styleOverrides: { root: { '&.Mui-focusVisible': { outline: '3px solid #f36aa5', outlineOffset: 3 } } },
    },
  },
})
