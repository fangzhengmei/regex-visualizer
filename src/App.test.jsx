import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'
import { describe, it, expect } from 'vitest'

describe('App', () => {
  it('should render the header', () => {
    render(<App />)
    
    expect(screen.getByText(/正则表达式可视化测试器/i)).toBeInTheDocument()
    expect(screen.getByText(/输入正则表达式和测试文本/i)).toBeInTheDocument()
  })

  it('should render all input sections', () => {
    render(<App />)
    
    expect(screen.getByLabelText(/正则表达式/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/测试文本/i)).toBeInTheDocument()
    expect(screen.getByText(/标志位/i)).toBeInTheDocument()
  })

  it('should display match count when there are matches', () => {
    render(<App />)
    
    const regexInput = screen.getByPlaceholderText(/输入正则表达式/i)
    const testTextarea = screen.getByPlaceholderText(/输入要测试的文本/i)
    
    fireEvent.change(regexInput, { target: { value: '\\d+' } })
    fireEvent.change(testTextarea, { target: { value: '123 456 789' } })
    
    expect(screen.getByText(/找到/i)).toBeInTheDocument()
    expect(screen.getByTestId('match-count')).toHaveTextContent('3')
  })

  it('should handle ignore case flag', () => {
    render(<App />)
    
    const regexInput = screen.getByPlaceholderText(/输入正则表达式/i)
    const testTextarea = screen.getByPlaceholderText(/输入要测试的文本/i)
    const ignoreCaseCheckbox = screen.getByLabelText(/忽略大小写/i)
    
    fireEvent.change(regexInput, { target: { value: 'test' } })
    fireEvent.change(testTextarea, { target: { value: 'TEST test Test' } })
    
    expect(screen.getByTestId('match-count')).toHaveTextContent('1')
    
    fireEvent.click(ignoreCaseCheckbox)
    
    expect(screen.getByTestId('match-count')).toHaveTextContent('3')
  })

  it('should handle matches at the beginning of text', () => {
    render(<App />)
    
    const regexInput = screen.getByPlaceholderText(/输入正则表达式/i)
    const testTextarea = screen.getByPlaceholderText(/输入要测试的文本/i)
    
    fireEvent.change(regexInput, { target: { value: '\\d+' } })
    fireEvent.change(testTextarea, { target: { value: '123 apples and 456' } })
    
    expect(screen.getByTestId('match-count')).toHaveTextContent('2')
    expect(screen.getByTestId('highlight-match-0')).toHaveTextContent('123')
    expect(screen.getByTestId('highlight-match-1')).toHaveTextContent('456')
  })

  it('should show error for invalid regex', () => {
    render(<App />)
    
    const regexInput = screen.getByPlaceholderText(/输入正则表达式/i)
    fireEvent.change(regexInput, { target: { value: '[' } })
    
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })

  it('should display capture groups when present', () => {
    render(<App />)
    
    const regexInput = screen.getByPlaceholderText(/输入正则表达式/i)
    const testTextarea = screen.getByPlaceholderText(/输入要测试的文本/i)
    
    fireEvent.change(regexInput, { target: { value: '(\\w+) (\\w+)' } })
    fireEvent.change(testTextarea, { target: { value: 'John Doe' } })
    
    expect(screen.getByText(/捕获组详情/i)).toBeInTheDocument()
    expect(screen.getByText(/组 1:/i)).toBeInTheDocument()
    expect(screen.getByText('John')).toBeInTheDocument()
    expect(screen.getByText(/组 2:/i)).toBeInTheDocument()
    expect(screen.getByText('Doe')).toBeInTheDocument()
  })
})
