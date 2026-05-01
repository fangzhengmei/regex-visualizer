import { render, screen } from '@testing-library/react'
import MatchHighlighter from './MatchHighlighter'
import { describe, it, expect } from 'vitest'

describe('MatchHighlighter', () => {
  it('should show empty text message when no text provided', () => {
    render(<MatchHighlighter text="" matches={[]} />)
    
    expect(screen.getByText(/请输入测试文本/i)).toBeInTheDocument()
  })

  it('should show no matches message when no matches found', () => {
    render(<MatchHighlighter text="Hello world" matches={[]} />)
    
    expect(screen.getByText(/暂无匹配结果/i)).toBeInTheDocument()
  })

  it('should highlight matches correctly', () => {
    const text = 'I have 123 apples and 456 oranges'
    const matches = [
      { fullMatch: '123', index: 7, endIndex: 10, groups: [] },
      { fullMatch: '456', index: 22, endIndex: 25, groups: [] }
    ]
    render(<MatchHighlighter text={text} matches={matches} />)
    
    const highlights = screen.getAllByRole('mark')
    expect(highlights).toHaveLength(2)
    expect(highlights[0]).toHaveTextContent('123')
    expect(highlights[1]).toHaveTextContent('456')
  })

  it('should use data-testid for match elements', () => {
    const text = 'I have 123 apples and 456 oranges'
    const matches = [
      { fullMatch: '123', index: 7, endIndex: 10, groups: [] },
      { fullMatch: '456', index: 22, endIndex: 25, groups: [] }
    ]
    render(<MatchHighlighter text={text} matches={matches} />)
    
    expect(screen.getByTestId('highlight-match-0')).toHaveTextContent('123')
    expect(screen.getByTestId('highlight-match-1')).toHaveTextContent('456')
  })

  it('should display full text with matches using data-testid', () => {
    const text = 'I have 123 apples and 456 oranges'
    const matches = [
      { fullMatch: '123', index: 7, endIndex: 10, groups: [] },
      { fullMatch: '456', index: 22, endIndex: 25, groups: [] }
    ]
    render(<MatchHighlighter text={text} matches={matches} />)
    
    const highlightText = screen.getByTestId('highlight-text')
    expect(highlightText).toHaveTextContent(text)
  })

  it('should handle matches at the beginning correctly', () => {
    const text = '123 apples and 456'
    const matches = [
      { fullMatch: '123', index: 0, endIndex: 3, groups: [] },
      { fullMatch: '456', index: 15, endIndex: 18, groups: [] }
    ]
    render(<MatchHighlighter text={text} matches={matches} />)
    
    const highlightText = screen.getByTestId('highlight-text')
    expect(highlightText).toHaveTextContent(text)
    expect(screen.getByTestId('highlight-match-0')).toHaveTextContent('123')
    expect(screen.getByTestId('highlight-match-1')).toHaveTextContent('456')
  })
})
