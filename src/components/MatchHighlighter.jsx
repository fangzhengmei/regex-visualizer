import { highlightMatches } from '../utils/regexUtils'

const MatchHighlighter = ({ text, matches }) => {
  const segments = highlightMatches(text, matches)

  if (!text) {
    return (
      <div className="highlight-container empty">
        <p className="empty-text">请输入测试文本...</p>
      </div>
    )
  }

  if (matches.length === 0) {
    return (
      <div className="highlight-container no-matches">
        <p className="no-matches-text">暂无匹配结果</p>
      </div>
    )
  }

  return (
    <div className="highlight-container" data-testid="highlight-container">
      <pre className="highlight-text" data-testid="highlight-text">
        {segments.map((segment, index) => (
          segment.isMatch ? (
            <mark
              key={index}
              className="highlight-match"
              data-testid={`highlight-match-${segment.matchIndex}`}
              data-match-index={segment.matchIndex}
              title={`匹配 ${segment.matchIndex + 1}: ${segment.text}`}
            >
              {segment.text}
            </mark>
          ) : (
            <span key={index} data-testid={`highlight-segment-${index}`}>
              {segment.text}
            </span>
          )
        ))}
      </pre>
    </div>
  )
}

export default MatchHighlighter
