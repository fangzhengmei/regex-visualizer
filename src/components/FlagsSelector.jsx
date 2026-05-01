const FlagsSelector = ({ flags, onChange }) => {
  const flagOptions = [
    { name: 'global', label: 'g', description: '全局匹配 (global)', key: 'g' },
    { name: 'ignoreCase', label: 'i', description: '忽略大小写 (ignoreCase)', key: 'i' },
    { name: 'multiline', label: 'm', description: '多行模式 (multiline)', key: 'm' },
  ]

  return (
    <div className="flags-section">
      <label className="flags-label">标志位</label>
      <div className="flags-container" role="group" aria-label="正则表达式标志位">
        {flagOptions.map((option) => (
          <label key={option.name} className="flag-option">
            <input
              type="checkbox"
              className="flag-checkbox"
              checked={flags[option.name]}
              onChange={(e) => onChange(option.name, e.target.checked)}
              aria-label={option.description}
            />
            <span className="flag-label">
              <span className="flag-key">{option.label}</span>
              <span className="flag-desc">{option.description}</span>
            </span>
          </label>
        ))}
      </div>
    </div>
  )
}

export default FlagsSelector
