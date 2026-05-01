import { useState, useMemo } from 'react'
import RegexInput from './components/RegexInput'
import TestInput from './components/TestInput'
import FlagsSelector from './components/FlagsSelector'
import MatchHighlighter from './components/MatchHighlighter'
import CaptureGroupsPanel from './components/CaptureGroupsPanel'
import { parseRegexPattern, findAllMatches, buildRegexFlags, flagsToString } from './utils/regexUtils'
import './App.css'

function App() {
  const [pattern, setPattern] = useState('')
  const [testText, setTestText] = useState('')
  const [flags, setFlags] = useState({
    global: true,
    ignoreCase: false,
    multiline: false
  })

  const flagsString = flagsToString(flags)
  
  const { regex, error: regexError } = useMemo(() => {
    return parseRegexPattern(pattern, flagsString)
  }, [pattern, flagsString])

  const matches = useMemo(() => {
    if (!regex || regexError) return []
    return findAllMatches(regex, testText)
  }, [regex, testText, regexError])

  const handleFlagChange = (flagName, value) => {
    setFlags(prev => ({
      ...prev,
      [flagName]: value
    }))
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>正则表达式可视化测试器</h1>
        <p>输入正则表达式和测试文本，查看匹配结果和捕获组详情</p>
      </header>

      <main className="app-main">
        <div className="input-section">
          <RegexInput 
            pattern={pattern}
            onChange={setPattern}
            flags={flagsString}
            error={regexError}
          />

          <FlagsSelector 
            flags={flags}
            onChange={handleFlagChange}
          />

          <TestInput 
            text={testText}
            onChange={setTestText}
          />
        </div>

        <div className="results-section">
          <div className="match-results">
          <h2>匹配结果</h2>
          <div className="match-count">
            找到 <span className="count" data-testid="match-count">{matches.length}</span> 个匹配
          </div>
          <MatchHighlighter 
            text={testText}
            matches={matches}
          />
        </div>

        <CaptureGroupsPanel matches={matches} />
        </div>
      </main>
    </div>
  )
}

export default App
