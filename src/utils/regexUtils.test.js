import {
  parseRegexPattern,
  findAllMatches,
  highlightMatches,
  buildRegexFlags,
  flagsToString
} from './regexUtils'

describe('regexUtils', () => {
  describe('parseRegexPattern', () => {
    it('should parse a valid regex pattern', () => {
      const result = parseRegexPattern('\\d+', 'g')
      expect(result.regex).toBeDefined()
      expect(result.error).toBeNull()
      expect(result.regex.test('123')).toBe(true)
    })

    it('should return error for invalid regex pattern', () => {
      const result = parseRegexPattern('[', 'g')
      expect(result.regex).toBeNull()
      expect(result.error).toBeDefined()
      expect(result.error).toContain('Invalid')
    })

    it('should handle empty pattern', () => {
      const result = parseRegexPattern('', 'g')
      expect(result.regex).toBeDefined()
      expect(result.error).toBeNull()
    })
  })

  describe('findAllMatches', () => {
    it('should find all matches in text', () => {
      const regex = /\d+/g
      const text = 'I have 123 apples and 456 oranges'
      const matches = findAllMatches(regex, text)
      
      expect(matches).toHaveLength(2)
      expect(matches[0].fullMatch).toBe('123')
      expect(matches[0].index).toBe(7)
      expect(matches[0].endIndex).toBe(10)
      expect(matches[1].fullMatch).toBe('456')
      expect(matches[1].index).toBe(22)
      expect(matches[1].endIndex).toBe(25)
    })

    it('should handle global flag properly', () => {
      const regex = /test/
      const text = 'test test test'
      const matches = findAllMatches(regex, text)
      
      expect(matches).toHaveLength(3)
    })

    it('should return empty array for no matches', () => {
      const regex = /xyz/g
      const text = 'abc def ghi'
      const matches = findAllMatches(regex, text)
      
      expect(matches).toHaveLength(0)
    })

    it('should handle capture groups', () => {
      const regex = /(\w+) (\w+)/g
      const text = 'John Doe, Jane Smith'
      const matches = findAllMatches(regex, text)
      
      expect(matches).toHaveLength(2)
      expect(matches[0].fullMatch).toBe('John Doe')
      expect(matches[0].groups).toHaveLength(2)
      expect(matches[0].groups[0].value).toBe('John')
      expect(matches[0].groups[1].value).toBe('Doe')
      expect(matches[1].groups[0].value).toBe('Jane')
      expect(matches[1].groups[1].value).toBe('Smith')
    })

    it('should return empty array for null regex', () => {
      const matches = findAllMatches(null, 'test')
      expect(matches).toHaveLength(0)
    })

    it('should return empty array for empty text', () => {
      const regex = /test/g
      const matches = findAllMatches(regex, '')
      expect(matches).toHaveLength(0)
    })
  })

  describe('highlightMatches', () => {
    it('should return single segment with no matches', () => {
      const text = 'Hello world'
      const segments = highlightMatches(text, [])
      
      expect(segments).toHaveLength(1)
      expect(segments[0].text).toBe('Hello world')
      expect(segments[0].isMatch).toBe(false)
    })

    it('should return segments with matches highlighted', () => {
      const text = 'I have 123 apples and 456 oranges'
      const matches = [
        { fullMatch: '123', index: 7, endIndex: 10, groups: [] },
        { fullMatch: '456', index: 22, endIndex: 25, groups: [] }
      ]
      const segments = highlightMatches(text, matches)
      
      expect(segments).toHaveLength(5)
      
      expect(segments[0].text).toBe('I have ')
      expect(segments[0].isMatch).toBe(false)
      
      expect(segments[1].text).toBe('123')
      expect(segments[1].isMatch).toBe(true)
      expect(segments[1].matchIndex).toBe(0)
      
      expect(segments[2].text).toBe(' apples and ')
      expect(segments[2].isMatch).toBe(false)
      
      expect(segments[3].text).toBe('456')
      expect(segments[3].isMatch).toBe(true)
      expect(segments[3].matchIndex).toBe(1)
      
      expect(segments[4].text).toBe(' oranges')
      expect(segments[4].isMatch).toBe(false)
    })

    it('should handle matches at the beginning', () => {
      const text = '123 apples and 456'
      const matches = [
        { fullMatch: '123', index: 0, endIndex: 3, groups: [] },
        { fullMatch: '456', index: 15, endIndex: 18, groups: [] }
      ]
      const segments = highlightMatches(text, matches)
      
      expect(segments).toHaveLength(3)
      expect(segments[0].isMatch).toBe(true)
      expect(segments[0].text).toBe('123')
      expect(segments[1].isMatch).toBe(false)
      expect(segments[1].text).toBe(' apples and ')
      expect(segments[2].isMatch).toBe(true)
      expect(segments[2].text).toBe('456')
    })

    it('should handle matches at the end', () => {
      const text = 'apples and 456'
      const matches = [
        { fullMatch: '456', index: 11, endIndex: 14, groups: [] }
      ]
      const segments = highlightMatches(text, matches)
      
      expect(segments).toHaveLength(2)
      expect(segments[0].text).toBe('apples and ')
      expect(segments[0].isMatch).toBe(false)
      expect(segments[1].text).toBe('456')
      expect(segments[1].isMatch).toBe(true)
    })
  })

  describe('buildRegexFlags', () => {
    it('should parse flags string', () => {
      const flags = buildRegexFlags('gim')
      expect(flags.global).toBe(true)
      expect(flags.ignoreCase).toBe(true)
      expect(flags.multiline).toBe(true)
    })

    it('should handle partial flags', () => {
      const flags = buildRegexFlags('gi')
      expect(flags.global).toBe(true)
      expect(flags.ignoreCase).toBe(true)
      expect(flags.multiline).toBe(false)
    })

    it('should handle empty flags', () => {
      const flags = buildRegexFlags('')
      expect(flags.global).toBe(false)
      expect(flags.ignoreCase).toBe(false)
      expect(flags.multiline).toBe(false)
    })
  })

  describe('flagsToString', () => {
    it('should convert flags object to string', () => {
      const flags = {
        global: true,
        ignoreCase: true,
        multiline: true
      }
      expect(flagsToString(flags)).toBe('gim')
    })

    it('should handle partial flags', () => {
      const flags = {
        global: true,
        ignoreCase: false,
        multiline: true
      }
      expect(flagsToString(flags)).toBe('gm')
    })

    it('should handle no flags', () => {
      const flags = {
        global: false,
        ignoreCase: false,
        multiline: false
      }
      expect(flagsToString(flags)).toBe('')
    })
  })
})
