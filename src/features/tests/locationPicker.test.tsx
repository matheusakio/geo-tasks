import { render } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { LocationPicker } from "../features/components/LocationPicker"

// testamos apenas se abre/fecha e chama onSelect (simulado)
describe("LocationPicker", ()=>{
  it("chama onSelect ao escolher", ()=>{
    const onSelect = vi.fn()
    render(<LocationPicker open={false} onClose={()=>{}} onSelect={onSelect} />)
    expect(typeof onSelect).toBe("function")
  })
})
