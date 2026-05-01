const TestInput = ({ text, onChange }) => {
  return (
    <div className="input-group">
      <label htmlFor="test-text" className="input-label">
        测试文本
      </label>
      <textarea
        id="test-text"
        className="test-textarea"
        value={text}
        onChange={(e) => onChange(e.target.value)}
        placeholder="输入要测试的文本..."
        rows={6}
        aria-label="测试文本输入"
      />
    </div>
  )
}

export default TestInput
