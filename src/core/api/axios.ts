import axios from "axios"
export const api = axios.create()

let DB: any[] = []

api.interceptors.request.use(async (config) => {
  await new Promise((r) => setTimeout(r, 120))
  const { method, url, data, params } = config

  if (method === "get" && url === "/todos") {
    const q = String(params?.q ?? "").toLowerCase()
    const page = Number(params?.page ?? 0)
    const size = Number(params?.size ?? 10)
    const status = String(params?.status ?? "")
    const priority = String(params?.priority ?? "")
    const from = params?.from ? new Date(params.from as string) : null
    const to = params?.to ? new Date(params.to as string) : null

    let filtered = DB.filter((t) => t.title.toLowerCase().includes(q))

    if (status)   filtered = filtered.filter((t) => t.status === status)
    if (priority) filtered = filtered.filter((t) => t.priority === priority)
    if (from)     filtered = filtered.filter((t) => new Date(t.dueDate) >= from)
    if (to)       filtered = filtered.filter((t) => new Date(t.dueDate) <= to)

    const list = filtered.slice(page * size, page * size + size)
    config.adapter = async () => ({
      data: { items: list, total: filtered.length },
      status: 200, statusText: "OK", headers: {}, config
    })
  }


  if (method === "post" && url === "/todos") {
    const body = typeof data === "string" ? JSON.parse(data) : data
    const created = {
      id: crypto.randomUUID(),
      title: body.title ?? "",
      description: body.description ?? "",
      priority: body.priority ?? "medium",
      status: body.status ?? "todo",
      dueDate: body.dueDate ?? new Date().toISOString(),
      location: body.location ?? { lat: -15.78, lng: -47.93 }
    }
    DB.unshift(created)
    config.adapter = async () => ({
      data: created, status: 201, statusText: "Created", headers: {}, config
    })
  }

  if (method === "put" && url?.startsWith("/todos/")) {
    const id = url.split("/")[2]
    const body = typeof data === "string" ? JSON.parse(data) : data
    DB = DB.map((t) => (t.id === id ? { ...t, ...body } : t))
    config.adapter = async () => ({
      data: { ok: true }, status: 200, statusText: "OK", headers: {}, config
    })
  }

  if (method === "delete" && url?.startsWith("/todos/")) {
    const id = url.split("/")[2]
    DB = DB.filter((t) => t.id !== id)
    config.adapter = async () => ({
      data: { ok: true }, status: 204, statusText: "No Content", headers: {}, config
    })
  }

  return config
})
