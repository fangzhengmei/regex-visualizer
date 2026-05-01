import { render, screen, fireEvent } from '@testing-library/react'
import FlagsSelector from './FlagsSelector'
import { describe, it, expect, vi } from 'vitest'

describe('FlagsSelector', () => {
  it('should render correctly', () => {
    const flags = {
      global: true,
      ignoreCase: false,
      multiline: false
    }
    render(<FlagsSelector flags={flags} onChange={() => {}} />)
    
    expect(screen.getByText(/标志位/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/全局匹配/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/忽略大小写/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/多行模式/i)).toBeInTheDocument()
  })

  it('should display flags correctly', () => {
    const flags = {
      global: true,
      ignoreCase: true,
      multiline: false
    }
    render(<FlagsSelector flags={flags} onChange={() => {}} />)
    
    expect(screen.getByLabelText(/全局匹配/i)).toBeChecked()
    expect(screen.getByLabelText(/忽略大小写/i)).toBeChecked()
    expect(screen.getByLabelText(/多行模式/i)).not.toBeChecked()
  })

  it('should call onChange when flag is toggled', () => {
    const onChange = vi.fn()
    const flags = {
      global: true,
      ignoreCase: false,
      multiline: false
    }
    render(<FlagsSelector flags={flags} onChange={onChange} />)
    
    const ignoreCaseCheckbox = screen.getByLabelText(/忽略大小写/i)
    fireEvent.click(ignoreCaseCheckbox)
    
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith('ignoreCase', true)
  })

  it('should call onChange with false when unchecking a flag', () => {
    const onChange = vi.fn()
    const flags = {
      global: true,
      ignoreCase: false,
      multiline: false
    }
    render(<FlagsSelector flags={flags} onChange={onChange} />)
    
    const globalCheckbox = screen.getByLabelText(/全局匹配/i)
    fireEvent.click(globalCheckbox)
    
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith('global', false)
  })
})
