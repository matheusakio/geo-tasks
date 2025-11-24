import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    background: { default: "#F7F7F7", paper: "#FFFFFF" },
    primary: { main: "#2E7D32" },
    secondary: { main: "#66BB6A" },
    grey: { 50: "#FAFAFA" } as any,
  },
  shape: { borderRadius: 12 },
  components: {
    MuiPaper: { styleOverrides: { root: { borderRadius: 12 } } },
    MuiButton: { styleOverrides: { root: { textTransform: "none", borderRadius: 10 } } },
    MuiAppBar: { styleOverrides: { root: { backdropFilter: "saturate(120%) blur(8px)" } } },
  },
  typography: {
    fontFamily: `'Inter', system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, "Helvetica Neue", Arial`,
  },
});

export default theme;
