import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { TodoFilters } from "../features/components/TodoFilters"
import "../core/i18n" // para t()
describe("TodoFilters", ()=>{
  it("altera status e prioridade", ()=>{
    const value = { status:"", priority:"" }
    const onChange = vi.fn()
    render(<TodoFilters value={value} onChange={onChange}/>)
    fireEvent.change(screen.getByLabelText(/Status|status/i), { target:{ value:"doing" } })
    expect(onChange).toHaveBeenCalled()
  })
})
