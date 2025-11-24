import { api } from "../../core/api/axios"

export async function deleteTodo(id: string) {
  await api.delete(`/todos/${id}`)
}
