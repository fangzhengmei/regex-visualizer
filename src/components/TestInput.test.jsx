import { render, screen, fireEvent } from '@testing-library/react'
import TestInput from './TestInput'
import { describe, it, expect, vi } from 'vitest'

describe('TestInput', () => {
  it('should render correctly', () => {
    render(<TestInput text="" onChange={() => {}} />)
    
    expect(screen.getByLabelText(/测试文本/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/输入要测试的文本/i)).toBeInTheDocument()
  })

  it('should display the text value', () => {
    const text = 'This is a test text with 123 numbers'
    render(<TestInput text={text} onChange={() => {}} />)
    
    const textarea = screen.getByPlaceholderText(/输入要测试的文本/i)
    expect(textarea.value).toBe(text)
  })

  it('should call onChange when textarea changes', () => {
    const onChange = vi.fn()
    render(<TestInput text="" onChange={onChange} />)
    
    const textarea = screen.getByPlaceholderText(/输入要测试的文本/i)
    fireEvent.change(textarea, { target: { value: 'new text' } })
    
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith('new text')
  })
})
