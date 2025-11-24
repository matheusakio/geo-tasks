import {
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TablePagination,
  IconButton,
  Stack,
  Chip,
  useMediaQuery,
  Button
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import FilterListIcon from "@mui/icons-material/FilterList";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getTodos } from "../api/getTodos";
import { deleteTodo } from "../api/deleteTodo";
import { useTranslation } from "react-i18next";
import type { TodoFilters } from "../hooks/useTodoFilters";
import { TodoFiltersModal } from "./TodoFiltersModal";
import { TodoSearchBar } from "./TodoSearchBar";
import { useSnack } from "../../core/providers/SnackProvider";
import { useState } from "react";
import { PRIORITY_COLORS } from "../../core/theme/constants";

export function TodoTable({
  onEdit,
  filters,
  onFiltersChange,
}: {
  onEdit: (id: string, data: any) => void; // ← Mudei a assinatura aqui
  filters: TodoFilters;
  onFiltersChange: {
    setQ: (v: string) => void;
    setStatus: (v: TodoFilters["status"]) => void;
    setPriority: (v: TodoFilters["priority"]) => void;
    setFrom: (v: string) => void;
    setTo: (v: string) => void;
    setPage: (v: number) => void;
    setSize: (v: number) => void;
    resetPage: () => void;
  };
}) {
  const { t } = useTranslation();
  const isXs = useMediaQuery("(max-width:600px)");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { showSnack } = useSnack();
  const qc = useQueryClient();

  const { data } = useQuery({
    queryKey: ["todos", filters],
    queryFn: () => getTodos(filters),
  });

  const del = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["todos"] });
      showSnack({ message: t("messages.deleted"), severity: "error" });
    },
  });

  return (
    <Paper sx={{ p: { xs: 1.5, sm: 2 } }}>
      <Stack
        direction="row"
        spacing={1}
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 2 }}
      >
        <TodoSearchBar
          value={filters.q}
          onChange={(v) => {
            onFiltersChange.setQ(v);
            onFiltersChange.resetPage();
          }}
        />

        <Button
          variant="outlined"
          startIcon={<FilterListIcon />}
          onClick={() => setFiltersOpen(true)}
          sx={{ whiteSpace: "nowrap" }}
        >
          {t("filters.open")}
        </Button>
      </Stack>

      {/* Tabela */}
      <Table
        size={isXs ? "small" : "medium"}
        sx={{
          "& tbody tr:nth-of-type(odd)": { backgroundColor: "rgba(0,0,0,0.02)" },
        }}
      >
        <TableHead>
          <TableRow>
            <TableCell>{t("table.title")}</TableCell>
            <TableCell>{t("table.priority")}</TableCell>
            <TableCell>{t("table.dueDate")}</TableCell>
            <TableCell>{t("table.status")}</TableCell>
            <TableCell align="right">{t("table.actions")}</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {(data?.items ?? []).map((todo) => (
            <TableRow key={todo.id} hover>
              <TableCell
                sx={{
                  maxWidth: 280,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {todo.title}
              </TableCell>

              <TableCell>
                <Chip
                  size="small"
                  label={t(`priority.${todo.priority}`)}
                  sx={{
                    bgcolor: PRIORITY_COLORS[todo.priority].bg,
                    color: PRIORITY_COLORS[todo.priority].text,
                    fontWeight: 600,
                  }}
                />
              </TableCell>

              <TableCell>
                {new Date(todo.dueDate).toLocaleDateString()}
              </TableCell>

              <TableCell>{t(`status.${todo.status}`)}</TableCell>

              <TableCell align="right">
                <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                  <IconButton
                    size={isXs ? "small" : "medium"}
                    onClick={() => onEdit(todo.id, todo)} // ← AQUI: passe todo como segundo parâmetro
                  >
                    <EditIcon fontSize="inherit" />
                  </IconButton>

                  <IconButton
                    size={isXs ? "small" : "medium"}
                    onClick={() => del.mutate(todo.id)}
                  >
                    <DeleteIcon fontSize="inherit" />
                  </IconButton>
                </Stack>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <TablePagination
        component="div"
        count={data?.total ?? 0}
        page={filters.page}
        rowsPerPage={filters.size}
        onPageChange={(_, p) => onFiltersChange.setPage(p)}
        onRowsPerPageChange={(e) => {
          onFiltersChange.setSize(parseInt(e.target.value, 10));
          onFiltersChange.setPage(0);
        }}
        rowsPerPageOptions={[10, 25, 50]}
      />

      <TodoFiltersModal
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        filters={filters}
        onFiltersChange={onFiltersChange}
      />
    </Paper>
  );
}
