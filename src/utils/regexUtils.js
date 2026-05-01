export function parseRegexPattern(pattern, flags = '') {
  try {
    const regex = new RegExp(pattern, flags)
    return { regex, error: null }
  } catch (error) {
    return { regex: null, error: error.message }
  }
}

export function findAllMatches(regex, text) {
  if (!regex || !text) return []
  
  const matches = []
  const globalRegex = new RegExp(regex.source, regex.flags.includes('g') ? regex.flags : regex.flags + 'g')
  let match
  
  while ((match = globalRegex.exec(text)) !== null) {
    const matchResult = {
      fullMatch: match[0],
      index: match.index,
      endIndex: match.index + match[0].length,
      groups: []
    }
    
    for (let i = 1; i < match.length; i++) {
      if (match[i] !== undefined) {
        matchResult.groups.push({
          index: i,
          value: match[i],
          startIndex: match.index + match[0].indexOf(match[i]),
          endIndex: match.index + match[0].indexOf(match[i]) + match[i].length
        })
      }
    }
    
    matches.push(matchResult)
    
    if (match[0].length === 0) {
      globalRegex.lastIndex++
    }
  }
  
  return matches
}

export function highlightMatches(text, matches) {
  if (!matches || matches.length === 0) {
    return [{ text, isMatch: false }]
  }
  
  const segments = []
  let currentIndex = 0
  
  const sortedMatches = [...matches].sort((a, b) => a.index - b.index)
  
  for (let i = 0; i < sortedMatches.length; i++) {
    const match = sortedMatches[i]
    
    if (match.index > currentIndex) {
      segments.push({
        text: text.slice(currentIndex, match.index),
        isMatch: false
      })
    }
    
    segments.push({
      text: text.slice(match.index, match.endIndex),
      isMatch: true,
      matchIndex: i
    })
    
    currentIndex = match.endIndex
  }
  
  if (currentIndex < text.length) {
    segments.push({
      text: text.slice(currentIndex),
      isMatch: false
    })
  }
  
  return segments
}

export function buildRegexFlags(flags) {
  return {
    global: flags.includes('g'),
    ignoreCase: flags.includes('i'),
    multiline: flags.includes('m')
  }
}

export function flagsToString(flags) {
  let result = ''
  if (flags.global) result += 'g'
  if (flags.ignoreCase) result += 'i'
  if (flags.multiline) result += 'm'
  return result
}
