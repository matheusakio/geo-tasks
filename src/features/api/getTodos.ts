import { api } from "../../core/api/axios"
import type { Todo } from "../types/todo.types"

export async function getTodos(params: { page: number; size: number; q: string }) {
  const { data } = await api.get<{ items: Todo[]; total: number }>("/todos", { params })
  return data
}
