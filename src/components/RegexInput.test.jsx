import { render, screen, fireEvent } from '@testing-library/react'
import RegexInput from './RegexInput'
import { describe, it, expect, vi } from 'vitest'

describe('RegexInput', () => {
  it('should render correctly', () => {
    render(<RegexInput pattern="" onChange={() => {}} flags="g" error={null} />)
    
    expect(screen.getByLabelText(/正则表达式/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/输入正则表达式/i)).toBeInTheDocument()
  })

  it('should display the pattern value', () => {
    const pattern = '\\d+'
    render(<RegexInput pattern={pattern} onChange={() => {}} flags="g" error={null} />)
    
    const input = screen.getByPlaceholderText(/输入正则表达式/i)
    expect(input.value).toBe(pattern)
  })

  it('should call onChange when input changes', () => {
    const onChange = vi.fn()
    render(<RegexInput pattern="" onChange={onChange} flags="g" error={null} />)
    
    const input = screen.getByPlaceholderText(/输入正则表达式/i)
    fireEvent.change(input, { target: { value: 'test' } })
    
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith('test')
  })

  it('should display error message when error is provided', () => {
    const error = 'Invalid regular expression'
    render(<RegexInput pattern="[" onChange={() => {}} flags="g" error={error} />)
    
    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByText(error)).toBeInTheDocument()
  })

  it('should display flags correctly', () => {
    const flags = 'gim'
    render(<RegexInput pattern="" onChange={() => {}} flags={flags} error={null} />)
    
    expect(screen.getByText(flags)).toBeInTheDocument()
  })
})
