// src/theme.js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        mode: 'light', // dark istersen 'dark' yapabilirsin
        primary: { main: '#1976d2' },
        secondary: { main: '#7c4dff' },
        background: { default: '#f7f9fc' },
    },
    shape: { borderRadius: 12 },
    components: {
        MuiButton: { styleOverrides: { root: { textTransform: 'none', borderRadius: 12 } } },
        MuiCard: { styleOverrides: { root: { borderRadius: 16 } } },
    },
});

export default theme;
