import { describe, it, expect } from "vitest"
import { countBy } from "../features/utils/aggregate"
const mk = (o:any={})=>({ priority:"low", status:"todo", ...o })
describe("dashboard aggregates", ()=>{
  it("status e prioridade", ()=>{
    const list = [mk(), mk({status:"done"}), mk({priority:"high"}), mk({priority:"medium"})]
    const s = Object.fromEntries(countBy(list,(t:any)=>t.status).map(x=>[x.name,x.value]))
    const p = Object.fromEntries(countBy(list,(t:any)=>t.priority).map(x=>[x.name,x.value]))
    expect(s.todo).toBe(1); expect(s.done).toBe(1)
    expect(p.low).toBe(1); expect(p.medium).toBe(1); expect(p.high).toBe(1)
  })
})
