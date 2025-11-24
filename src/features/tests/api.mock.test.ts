import { describe, it, expect } from "vitest"
import { api } from "../core/api/axios"

describe("API mock", ()=>{
  it("cria e lista", async ()=>{
    const post = await api.post("/todos", { title:"A", description:"B", priority:"low", dueDate:"2025-01-01", status:"todo", location:{lat:0,lng:0} })
    expect(post.status).toBe(201)
    const { data } = await api.get("/todos",{ params:{ page:0, size:10, q:"A" } })
    expect(data.items[0].title).toBe("A")
  })
})
