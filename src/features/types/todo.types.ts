export type Priority = "low" | "medium" | "high"
export type Status = "todo" | "doing" | "done"

export type TodoInput = {
  title: string
  description: string
  priority: Priority
  dueDate: string
  status: Status
  location: { lat: number; lng: number }
}

export type Todo = TodoInput & { id: string }
