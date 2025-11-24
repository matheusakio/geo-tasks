import { useMemo, useState } from "react"

export type TodoFilters = {
  q: string
  status: "" | "todo" | "doing" | "done"
  priority: "" | "low" | "medium" | "high"
  from: string // YYYY-MM-DD | ""
  to: string   // YYYY-MM-DD | ""
  page: number
  size: number
}

export function useTodoFilters() {
  const [q, setQ] = useState("")
  const [status, setStatus] = useState<TodoFilters["status"]>("")
  const [priority, setPriority] = useState<TodoFilters["priority"]>("")
  const [from, setFrom] = useState("")
  const [to, setTo] = useState("")
  const [page, setPage] = useState(0)
  const [size, setSize] = useState(10)

  const filters = useMemo(() => ({ q, status, priority, from, to, page, size }), [q, status, priority, from, to, page, size])

  const resetPage = () => setPage(0)

  return {
    filters,
    setQ, setStatus, setPriority, setFrom, setTo, setPage, setSize, resetPage
  }
}
