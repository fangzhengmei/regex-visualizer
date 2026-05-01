import { render, screen } from '@testing-library/react'
import CaptureGroupsPanel from './CaptureGroupsPanel'
import { describe, it, expect } from 'vitest'

describe('CaptureGroupsPanel', () => {
  it('should not render when no matches', () => {
    const { container } = render(<CaptureGroupsPanel matches={[]} />)
    
    expect(container.firstChild).toBeNull()
  })

  it('should show no capture groups message when matches have no groups', () => {
    const matches = [
      { fullMatch: '123', index: 0, endIndex: 3, groups: [] }
    ]
    render(<CaptureGroupsPanel matches={matches} />)
    
    expect(screen.getByText(/当前正则表达式没有捕获组/i)).toBeInTheDocument()
    expect(screen.getByText(/提示：使用圆括号/i)).toBeInTheDocument()
  })

  it('should display capture groups details', () => {
    const matches = [
      {
        fullMatch: 'John Doe',
        index: 0,
        endIndex: 8,
        groups: [
          { index: 1, value: 'John', startIndex: 0, endIndex: 4 },
          { index: 2, value: 'Doe', startIndex: 5, endIndex: 8 }
        ]
      }
    ]
    render(<CaptureGroupsPanel matches={matches} />)
    
    expect(screen.getByText(/匹配 1/i)).toBeInTheDocument()
    expect(screen.getByText(/完整匹配:/i)).toBeInTheDocument()
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText(/组 1:/i)).toBeInTheDocument()
    expect(screen.getByText('John')).toBeInTheDocument()
    expect(screen.getByText(/组 2:/i)).toBeInTheDocument()
    expect(screen.getByText('Doe')).toBeInTheDocument()
  })

  it('should display multiple matches with capture groups', () => {
    const matches = [
      {
        fullMatch: 'John Doe',
        index: 0,
        endIndex: 8,
        groups: [
          { index: 1, value: 'John', startIndex: 0, endIndex: 4 },
          { index: 2, value: 'Doe', startIndex: 5, endIndex: 8 }
        ]
      },
      {
        fullMatch: 'Jane Smith',
        index: 10,
        endIndex: 20,
        groups: [
          { index: 1, value: 'Jane', startIndex: 10, endIndex: 14 },
          { index: 2, value: 'Smith', startIndex: 15, endIndex: 20 }
        ]
      }
    ]
    render(<CaptureGroupsPanel matches={matches} />)
    
    expect(screen.getByText(/匹配 1/i)).toBeInTheDocument()
    expect(screen.getByText(/匹配 2/i)).toBeInTheDocument()
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('Jane Smith')).toBeInTheDocument()
  })
})
