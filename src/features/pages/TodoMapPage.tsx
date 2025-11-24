import { useState } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { TodoMap } from "../components/TodoMap"
import { TodoDetailDrawer } from "../components/TodoDetailDrawer"

export function TodoMapPage() {
  const [open, setOpen] = useState(false)
  const [todo, setTodo] = useState<any>(null)

  const qc = useQueryClient()

  const handleOpen = (id: string) => {
    const cache = qc.getQueryData<any>(["todos", { page:0, size:999, q:"" }])
    const item = cache?.items?.find((t: any) => t.id === id)

    if (item) {
      setTodo(item)
      setOpen(true)
    }
  }

  return (
    <>
      <TodoMap onOpen={handleOpen} />
      <TodoDetailDrawer
        open={open}
        onClose={() => setOpen(false)}
        todo={todo}
      />
    </>
  )
}
