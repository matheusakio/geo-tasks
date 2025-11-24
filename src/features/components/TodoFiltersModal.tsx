import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, MenuItem, Stack
} from "@mui/material"
import { useTranslation } from "react-i18next"
import type { TodoFilters } from "../hooks/useTodoFilters"

export function TodoFiltersModal({
  open,
  onClose,
  filters,
  onFiltersChange
}: {
  open: boolean
  onClose: () => void
  filters: TodoFilters
  onFiltersChange: {
    setStatus: (v: TodoFilters["status"]) => void
    setPriority: (v: TodoFilters["priority"]) => void
    setFrom: (v: string) => void
    setTo: (v: string) => void
    resetPage: () => void
  }
}) {
  const { t } = useTranslation()

  const apply = () => {
    onFiltersChange.resetPage()
    onClose()
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>{t("filters.title", "Filtros")}</DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        <Stack spacing={2}>
          <TextField
            select
            label={t("table.status")}
            value={filters.status}
            onChange={(e) => onFiltersChange.setStatus(e.target.value as any)}
            fullWidth
          >
            <MenuItem value="">{t("filters.all", "Todos")}</MenuItem>
            <MenuItem value="todo">{t("status.todo")}</MenuItem>
            <MenuItem value="doing">{t("status.doing")}</MenuItem>
            <MenuItem value="done">{t("status.done")}</MenuItem>
          </TextField>

          <TextField
            select
            label={t("table.priority")}
            value={filters.priority}
            onChange={(e) => onFiltersChange.setPriority(e.target.value as any)}
            fullWidth
          >
            <MenuItem value="">{t("filters.all", "Todos")}</MenuItem>
            <MenuItem value="low">{t("priority.low")}</MenuItem>
            <MenuItem value="medium">{t("priority.medium")}</MenuItem>
            <MenuItem value="high">{t("priority.high")}</MenuItem>
          </TextField>

          <TextField
            type="date"
            label={t("filters.from")}
            value={filters.from}
            onChange={(e) => onFiltersChange.setFrom(e.target.value)}
            InputLabelProps={{ shrink: true }}
            fullWidth
          />

          <TextField
            type="date"
            label={t("filters.to")}
            value={filters.to}
            onChange={(e) => onFiltersChange.setTo(e.target.value)}
            InputLabelProps={{ shrink: true }}
            fullWidth
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>{t("actions.cancel")}</Button>
        <Button variant="contained" onClick={apply}>
          {t("actions.apply", "Aplicar")}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
