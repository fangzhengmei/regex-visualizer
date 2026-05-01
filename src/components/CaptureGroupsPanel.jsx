const CaptureGroupsPanel = ({ matches }) => {
  const hasCaptureGroups = matches.some(match => match.groups.length > 0)

  if (matches.length === 0) {
    return null
  }

  return (
    <div className="capture-groups-panel">
      <h2>捕获组详情</h2>
      
      {!hasCaptureGroups ? (
        <div className="no-capture-groups">
          <p>当前正则表达式没有捕获组</p>
          <p className="hint">提示：使用圆括号 () 来创建捕获组</p>
        </div>
      ) : (
        <div className="capture-groups-list">
          {matches.map((match, matchIndex) => (
            <div key={matchIndex} className="match-item">
              <div className="match-header">
                <span className="match-title">匹配 {matchIndex + 1}</span>
                <span className="match-range">
                  位置: {match.index} - {match.endIndex}
                </span>
              </div>
              
              <div className="full-match">
                <span className="full-match-label">完整匹配:</span>
                <code className="full-match-value">{match.fullMatch}</code>
              </div>
              
              {match.groups.length > 0 && (
                <div className="capture-groups">
                  <h4 className="groups-label">捕获组:</h4>
                  <div className="groups-list">
                    {match.groups.map((group) => (
                      <div key={group.index} className="group-item">
                        <span className="group-index">组 {group.index}:</span>
                        <code className="group-value">{group.value}</code>
                        <span className="group-range">
                          ({group.startIndex} - {group.endIndex})
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CaptureGroupsPanel
