import { api } from "../../core/api/axios"
import type { TodoInput, Todo } from "../types/todo.types"

export async function createTodo(input: TodoInput) {
  const { data } = await api.post<Todo>("/todos", input)
  return data
}
