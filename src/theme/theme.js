import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",

    primary: {
      light: "#F2ECE4",
      main: "#DED0BF",
      dark: "#C7B39C",
    },

    secondary: {
      main: "#1A1A1A",
    },

    background: {
      default: "#F8F6F2",
      paper: "#ffffffb8",
    },

    text: {
      primary: "#1A1A1A",
      secondary: "#6A6A6A",
    },

    divider: "#E5E1DA",
  },

  typography: {
    fontFamily: '"Manrope", sans-serif',

    h1: {
      fontWeight: 700,
      fontSize: "2.8rem",
      lineHeight: 1.1,
      letterSpacing: "-0.01em",
    },

    h2: {
      fontWeight: 700,
      fontSize: "2.2rem",
      lineHeight: 1.2,
      letterSpacing: "-0.005em",
    },

    h3: {
      fontWeight: 600,
      fontSize: "2.2rem",
      lineHeight: 1.3,
    },

    h4: {
      fontWeight: 600,
      fontSize: "1.8rem",
      lineHeight: 1.3,
    },

    h5: {
      fontWeight: 600,
      fontSize: "1.5rem",
      lineHeight: 1.3,
    },

    h6: {
      fontWeight: 600,
      fontSize: "1.2rem",
      lineHeight: 1.3,
    },

    subtitle1: {
      fontWeight: 500,
    },

    subtitle2: {
      fontWeight: 500,
    },

    body1: {
      fontWeight: 400,
      fontSize: "1rem",
      lineHeight: 1.7,
    },

    body2: {
      fontWeight: 400,
      fontSize: "0.9rem",
      color: "#6A6A6A",
    },
    overline: {
      fontSize: "0.75rem",
      letterSpacing: ".35em",

      fontWeight: 500,
    },

    button: {
      fontWeight: 500,
      fontSize: "0.95rem",
      textTransform: "none",
    },
  },
});

export default theme;
