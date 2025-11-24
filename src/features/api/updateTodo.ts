import { api } from "../../core/api/axios"
import type { TodoInput } from "../types/todo.types"

export async function updateTodo(id: string, input: Partial<TodoInput>) {
  await api.put(`/todos/${id}`, input)
}
