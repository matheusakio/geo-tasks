import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { Snackbar, Alert } from "@mui/material";
import type { AlertColor } from "@mui/material/Alert";

type SnackOptions = {
  message: string;
  severity?: AlertColor;
  autoHideMs?: number;
};

type SnackContextValue = {
  showSnack: (opts: SnackOptions) => void;
};

const SnackContext = createContext<SnackContextValue | null>(null);

export function useSnack() {
  const ctx = useContext(SnackContext);
  if (!ctx) throw new Error("useSnack must be used inside <SnackProvider>");
  return ctx;
}

export function SnackProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [severity, setSeverity] = useState<AlertColor>("success");
  const [autoHideMs, setAutoHideMs] = useState(2500);

  const showSnack = useCallback((opts: SnackOptions) => {
    setMessage(opts.message);
    setSeverity(opts.severity ?? "success");
    setAutoHideMs(opts.autoHideMs ?? 2500);
    setOpen(true);
  }, []);

  const value = useMemo(() => ({ showSnack }), [showSnack]);

  return (
    <SnackContext.Provider value={value}>
      {children}

      <Snackbar
        open={open}
        onClose={() => setOpen(false)}
        autoHideDuration={autoHideMs}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          severity={severity}
          elevation={3}
          variant="filled"
          onClose={() => setOpen(false)}
        >
          {message}
        </Alert>
      </Snackbar>
    </SnackContext.Provider>
  );
}
