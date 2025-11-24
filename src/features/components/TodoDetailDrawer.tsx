import { Drawer, Box, Typography, Button } from "@mui/material"
import { useTranslation } from "react-i18next"
export function TodoDetailDrawer({ open, onClose, todo }:{
  open:boolean; onClose:()=>void; todo:any;
}) {
  const { t } = useTranslation()
  if (!todo) return null
  return (
<Drawer anchor="right" open={open} onClose={onClose}>
  <Box sx={{ width: 360, p: 4 }}>
    <Typography variant="h5" fontWeight={600} gutterBottom>
      {todo.title}
    </Typography>

    <Typography color="text.secondary" sx={{ mb: 2 }}>
      {todo.description}
    </Typography>

    <Typography sx={{ mb: 1 }}>
      <strong>{t("table.priority")}:</strong> {t(`priority.${todo.priority}`)}
    </Typography>

    <Typography sx={{ mb: 1 }}>
      <strong>{t("table.status")}:</strong> {t(`status.${todo.status}`)}
    </Typography>

    <Typography sx={{ mb: 3 }}>
      <strong>{t("table.dueDate")}:</strong> {new Date(todo.dueDate).toLocaleDateString()}
    </Typography>

  </Box>
</Drawer>

  )
}
