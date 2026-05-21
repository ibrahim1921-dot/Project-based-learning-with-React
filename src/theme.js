import { createTheme,responsiveFontSizes  } from "@mui/material";

let theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
      light: "#42a5f5",
      dark: "#1565c0",
    },
    secondary: {
      main: "#64748B",
    },
    background: {
      default: "#f8fafc",
      paper: '#ffffff',
    },
  },

  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
    h4: {
      fontSize: "1.5rem",
      fontWeight: 500,
      color: "#333333",
    },
    body1: {
      fontSize: "1rem",
      color: "#555555",
    },
    button: {
        textTransform: "none",
    },
  },
  components: {
    MuiTextField: {
        defaultProps: {
            defaultProps: {
                variant: "outlined",
                fullWidth: true,
                margin: "normal",
            }
        }
    }
  }

});

theme = responsiveFontSizes(theme);

export default theme;