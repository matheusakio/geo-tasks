import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, MenuItem, Box } from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { todoSchema, type TodoInput } from "../schemas/todo.schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTodo } from "../api/createTodo";
import { updateTodo } from "../api/updateTodo";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { LocationPicker } from "./LocationPicker";
import { useSnack } from "../../core/providers/SnackProvider";

export function TodoForm({
  open, onClose, editId, initialData
}: { open:boolean; onClose:()=>void; editId:string|null; initialData?:Partial<TodoInput> }) {
  const { t } = useTranslation();
  const { showSnack } = useSnack();
  const [pick, setPick] = useState(false);
  const qc = useQueryClient();

  const defaults: TodoInput = useMemo(() => ({
    title: initialData?.title ?? "",
    description: initialData?.description ?? "",
    priority: (initialData?.priority as any) ?? "",
    status: (initialData?.status as any) ?? "",
    dueDate: initialData?.dueDate ?? new Date().toISOString().split("T")[0],
    location: initialData?.location ?? (undefined as any),
  }), [initialData]);

  const { control, register, handleSubmit, reset, setValue,
    formState:{ errors, isValid, isSubmitting } } =
    useForm<TodoInput>({ resolver: zodResolver(todoSchema), mode: "onChange", defaultValues: defaults as any });

  useEffect(() => { reset(defaults as any); }, [defaults, reset]);

  const mCreate = useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["todos"] });
      showSnack({ message: t("messages.created"), severity: "success" });
      onClose();
    }
  });

  useEffect(() => {
      if (open) {
        reset(defaults as any);
      }
    }, [defaults, reset, open]);

  const mUpdate = useMutation({
    mutationFn: (v: TodoInput) => updateTodo(editId!, v),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["todos"] });
      showSnack({ message: t("messages.updated"), severity: "success" });
      onClose();
    }
  });

  const onSubmit = (data: TodoInput) => editId ? mUpdate.mutate(data) : mCreate.mutate(data);
  const handleClose = () => { onClose(); setTimeout(() => document.activeElement?.blur(), 20); };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ fontWeight: 700 }}>
        {editId ? t("actions.edit") : t("actions.newTask")}
      </DialogTitle>

      <DialogContent dividers sx={{ bgcolor: "grey.50" }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {/* Título */}
          <TextField
            fullWidth
            label={t("form.title")}
            {...register("title")}
            error={!!errors.title}
            helperText={errors.title?.message}
          />

          {/* Descrição */}
          <TextField
            fullWidth
            multiline
            minRows={3}
            label={t("form.description")}
            {...register("description")}
            error={!!errors.description}
            helperText={errors.description?.message}
          />

          {/* Linha com Prioridade e Status lado a lado */}
          <Box sx={{ display: "flex", gap: 2 }}>
            {/* Prioridade */}
            <Box sx={{ flex: 1 }}>
              <Controller name="priority" control={control} render={({ field }) => (
                <TextField
                  select
                  fullWidth
                  label={t("table.priority")}
                  {...field}
                  error={!!errors.priority}
                  helperText={errors.priority?.message}
                >
                  <MenuItem value="low">{t("priority.low")}</MenuItem>
                  <MenuItem value="medium">{t("priority.medium")}</MenuItem>
                  <MenuItem value="high">{t("priority.high")}</MenuItem>
                </TextField>
              )}/>
            </Box>

            {/* Status */}
            <Box sx={{ flex: 1 }}>
              <Controller name="status" control={control} render={({ field }) => (
                <TextField
                  select
                  fullWidth
                  label={t("table.status")}
                  {...field}
                  error={!!errors.status}
                  helperText={errors.status?.message}
                >
                  <MenuItem value="todo">{t("status.todo")}</MenuItem>
                  <MenuItem value="doing">{t("status.doing")}</MenuItem>
                  <MenuItem value="done">{t("status.done")}</MenuItem>
                </TextField>
              )}/>
            </Box>
          </Box>

          {/* Linha com Data e Localização lado a lado */}
          <Box sx={{ display: "flex", gap: 2 }}>
            {/* Data de Entrega */}
            <Box sx={{ flex: 1 }}>
              <Controller name="dueDate" control={control} render={({ field }) => (
                <TextField
                  type="date"
                  fullWidth
                  label={t("form.dueDate")}
                  InputLabelProps={{ shrink: true }}
                  {...field}
                  error={!!errors.dueDate}
                  helperText={errors.dueDate?.message}
                />
              )}/>
            </Box>

            {/* Localização */}
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => setPick(true)}
                sx={{
                  height: 56,
                  fontSize: '1rem'
                }}
              >
                {t("actions.selectLocation")}
              </Button>
              {errors.location && (
                <Box sx={{ color: "error.main", fontSize: 12, mt: 0.5 }}>
                  {t("errors.locationRequired", "Selecione a localização")}
                </Box>
              )}
            </Box>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={handleClose} color="inherit">{t("actions.cancel")}</Button>
        <Button variant="contained" onClick={handleSubmit(onSubmit)} disabled={!isValid || isSubmitting}>
          {t("actions.save")}
        </Button>
      </DialogActions>

      <LocationPicker
        open={pick}
        onClose={() => setPick(false)}
        onSelect={(p) => setValue("location", { lat: p.lat, lng: p.lng }, { shouldValidate: true })}
      />
    </Dialog>
  );
}
