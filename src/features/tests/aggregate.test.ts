import { describe, it, expect } from "vitest"
import { countBy } from "../features/utils/aggregate"
const todo = (o:any={}) => ({ id:"1", title:"t", description:"d", priority:"low", dueDate:"2025-01-01", status:"todo", location:{lat:0,lng:0}, ...o })
describe("countBy", ()=>{
  it("agrupa por status", ()=>{
    const r = countBy([todo(), todo({status:"doing"}), todo({status:"doing"}), todo({status:"done"})], x=>x.status)
    const map = Object.fromEntries(r.map(x=>[x.name,x.value]))
    expect(map.todo).toBe(1); expect(map.doing).toBe(2); expect(map.done).toBe(1)
  })
})
