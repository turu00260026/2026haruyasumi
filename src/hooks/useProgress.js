import { useState, useCallback, useRef } from 'react'

const defaultProgress = () => ({
  castleLevel: 0,
  totalSessions: 0,
  days: {},
  mistakeBank: [],
  startDate: new Date().toISOString(),
})

// grade: 2 or 3
export function useProgress(grade) {
  const storageKey = `steve_quest_grade${grade}`
  const keyRef = useRef(storageKey)
  keyRef.current = storageKey

  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      return saved ? JSON.parse(saved) : defaultProgress()
    } catch {
      return defaultProgress()
    }
  })

  // gradeが変わったら読み直し
  const loadForGrade = useCallback((g) => {
    const key = `steve_quest_grade${g}`
    try {
      const saved = localStorage.getItem(key)
      setProgress(saved ? JSON.parse(saved) : defaultProgress())
    } catch {
      setProgress(defaultProgress())
    }
  }, [])

  // sessionsPerLevel: 2年生は6、3年生は6
  const sessionsPerLevel = 6

  const completeSession = useCallback((dayKey, sessionKey, results) => {
    setProgress(prev => {
      const correct     = results.filter(r => r.correct).length
      const total       = results.length
      const newMistakes = results.filter(r => !r.correct).map(r => r.questionId)

      const dayData = prev.days[dayKey] || { sessions: {}, completedCount: 0 }
      const isNew   = !dayData.sessions[sessionKey]
      const updatedSessions = {
        ...dayData.sessions,
        [sessionKey]: { correct, total, completedAt: Date.now() }
      }
      const totalSessions = prev.totalSessions + (isNew ? 1 : 0)
      const newCastle     = Math.min(14, Math.floor(totalSessions / sessionsPerLevel))

      const next = {
        ...prev,
        totalSessions,
        castleLevel: newCastle,
        mistakeBank: [...new Set([...prev.mistakeBank, ...newMistakes])],
        days: {
          ...prev.days,
          [dayKey]: { ...dayData, sessions: updatedSessions, completedCount: Object.keys(updatedSessions).length }
        }
      }
      localStorage.setItem(keyRef.current, JSON.stringify(next))
      return next
    })
  }, [sessionsPerLevel])

  const resetProgress = useCallback(() => {
    const fresh = defaultProgress()
    localStorage.setItem(keyRef.current, JSON.stringify(fresh))
    setProgress(fresh)
  }, [])

  return { progress, completeSession, resetProgress, loadForGrade }
}
