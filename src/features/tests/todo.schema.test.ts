import { describe, it, expect } from "vitest"
import { todoSchema } from "../features/schemas/todo.schema"
describe("todoSchema", ()=>{
  it("valida ok", ()=>{
    const ok = todoSchema.safeParse({
      title:"A", description:"B", priority:"low", dueDate:"2025-01-01",
      status:"todo", location:{ lat:1, lng:2 }
    })
    expect(ok.success).toBe(true)
  })
  it("falha sem título", ()=>{
    const no = todoSchema.safeParse({ title:"", description:"B", priority:"low", dueDate:"2025-01-01", status:"todo", location:{lat:1,lng:2}})
    expect(no.success).toBe(false)
  })
})
