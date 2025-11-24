import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { I18nextProvider } from "react-i18next";
import i18n from "../i18n";
import theme from "../theme/muiTheme";
import { SnackProvider } from "./SnackProvider";

const client = new QueryClient();

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <BrowserRouter>
      <I18nextProvider i18n={i18n}>
        <QueryClientProvider client={client}>
          <ThemeProvider theme={theme}>
            <SnackProvider>
              <CssBaseline />
              {children}
            </SnackProvider>
          </ThemeProvider>
        </QueryClientProvider>
      </I18nextProvider>
    </BrowserRouter>
  );
}
