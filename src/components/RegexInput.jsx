const RegexInput = ({ pattern, onChange, flags, error }) => {
  return (
    <div className="input-group">
      <label htmlFor="regex-pattern" className="input-label">
        正则表达式
      </label>
      <div className="regex-input-container">
        <span className="regex-delimiter">/</span>
        <input
          id="regex-pattern"
          type="text"
          className={`regex-input ${error ? 'error' : ''}`}
          value={pattern}
          onChange={(e) => onChange(e.target.value)}
          placeholder="输入正则表达式，如：\d+ 或 [a-z]+"
          aria-label="正则表达式输入"
        />
        <span className="regex-delimiter">/</span>
        <span className="regex-flags">{flags}</span>
      </div>
      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}
    </div>
  )
}

export default RegexInput
