import { Button, Stack } from "@mui/material"
import { useRef, useState } from "react"
import { TodoTable } from "../components/TodoTable"
import { TodoForm } from "../components/TodoForm"
import { useTranslation } from "react-i18next"
import type { TodoInput } from "../types/todo.types"
import { useTodoFilters } from "../hooks/useTodoFilters"

const EMPTY: TodoInput = {
  title: "",
  description: "",
  priority: "low",
  status: "todo",
  dueDate: new Date().toISOString().split("T")[0],
  location: { lat: -15.78, lng: -47.93 }
}

export function TodosPage() {
  const { t } = useTranslation()

  const [open, setOpen] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [initialData, setInitialData] = useState<TodoInput>(EMPTY)

  const {
    filters,
    setQ, setStatus, setPriority, setFrom, setTo, setPage, setSize, resetPage
  } = useTodoFilters()

  const openNew = () => {
    setEditId(null)
    setInitialData(EMPTY)
    setOpen(true)
  }

  const openEdit = (id: string, data: TodoInput) => {
    setEditId(id)
    setInitialData(data)
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
  }

  return (
    <Stack spacing={2}>
      <Stack direction="row" justifyContent="flex-end">
        <Button variant="contained" onClick={openNew}>{t("actions.newTask")}</Button>
      </Stack>

      <TodoTable
        onEdit={(id, data) => {
          openEdit(id, data)
        }}
        filters={filters}
        onFiltersChange={{
          setQ, setStatus, setPriority, setFrom, setTo, setPage, setSize, resetPage
        }}
      />

      <TodoForm
        open={open}
        onClose={handleClose}
        editId={editId}
        initialData={initialData}
      />
    </Stack>
  )
}
