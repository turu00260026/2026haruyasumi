import { useState, useCallback } from 'react'
import { useProgress } from './hooks/useProgress'
import GradeSelectScreen from './screens/GradeSelectScreen'
import HomeScreen, { getTodayKey } from './screens/HomeScreen'
import SessionsScreen from './screens/SessionsScreen'
import QuestionScreen from './screens/QuestionScreen'
import FeedbackScreen from './screens/FeedbackScreen'
import ParentScreen from './screens/ParentScreen'

// 2年生
import {
  kanjiReadQuestions, kanjiWriteQuestions,
  additionQuestions, subtractionQuestions,
  multiplicationQuestions, readingQuestions,
  SESSION_TYPES,
} from './data/questions'

// 3年生
import {
  kanjiReadQuestions3, kanjiWriteQuestions3,
  romajiQuestions, multiplyCalcQuestions,
  divisionQuestions, scienceSocialQuestions,
  readingQuestions3, SESSION_TYPES_3,
} from './data/questions3'

// =====================================================
// 問題プール構築
// =====================================================
function buildQuestionList(sessionKey, count, grade) {
  let pool = []

  if (grade === 2) {
    if (sessionKey === 'kanji_read')     pool = [...kanjiReadQuestions]
    if (sessionKey === 'kanji_write')    pool = [...kanjiWriteQuestions]
    if (sessionKey === 'addition')       pool = [...additionQuestions]
    if (sessionKey === 'subtraction')    pool = [...subtractionQuestions]
    if (sessionKey === 'multiplication') pool = [...multiplicationQuestions]
    if (sessionKey === 'reading') {
      return flattenReading(readingQuestions, count)
    }
  }

  if (grade === 3) {
    if (sessionKey === 'kanji_read')     pool = [...kanjiReadQuestions3]
    if (sessionKey === 'kanji_write')    pool = [...kanjiWriteQuestions3]
    if (sessionKey === 'romaji')         pool = [...romajiQuestions]
    if (sessionKey === 'multiply_calc')  pool = [...multiplyCalcQuestions]
    if (sessionKey === 'division')       pool = [...divisionQuestions]
    if (sessionKey === 'science_social') {
      // 通常問題 + 文章読解をまぜる
      const passages = flattenReading(readingQuestions3, Math.floor(count / 3))
      const qs = [...scienceSocialQuestions]
        .sort(() => Math.random() - 0.5)
        .slice(0, count - passages.length)
        .map(q => q.type ? q : { ...q, type: sessionKey })
      return [...qs, ...passages].sort(() => Math.random() - 0.5)
    }
  }

  return pool
    .map(q => q.type ? q : { ...q, type: sessionKey })
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.min(count, pool.length))
}

function flattenReading(passages, count) {
  const flat = []
  const shuffled = [...passages].sort(() => Math.random() - 0.5)
  for (const p of shuffled) {
    for (const q of p.questions) {
      flat.push({ ...q, type: 'reading', passage: p.passage })
      if (flat.length >= count) break
    }
    if (flat.length >= count) break
  }
  return flat
}

// =====================================================
// App
// =====================================================
export default function App() {
  const [grade, setGrade] = useState(null) // null=未選択, 2, 3

  const { progress, completeSession, resetProgress, loadForGrade } =
    useProgress(grade ?? 2)

  const [screen, setScreen]           = useState('home')
  const [activeSession, setActiveSession] = useState(null)
  const [lastResult, setLastResult]   = useState(null)

  const handleSelectGrade = useCallback((g) => {
    setGrade(g)
    loadForGrade(g)
    setScreen('home')
  }, [loadForGrade])

  const sessionTypes = grade === 3 ? SESSION_TYPES_3 : SESSION_TYPES

  const startSession = useCallback((sessionKey) => {
    const cfg = sessionTypes.find(s => s.key === sessionKey)
    const questions = buildQuestionList(sessionKey, cfg.count, grade)
    setActiveSession({ key: sessionKey, questions, index: 0, results: [] })
    setScreen('question')
  }, [grade, sessionTypes])

  const handleAnswer = useCallback(({ questionId, correct, selected }) => {
    setActiveSession(prev => {
      const q = prev.questions[prev.index]
      setLastResult({ question: q, isCorrect: correct, selected })
      return { ...prev, results: [...prev.results, { questionId, correct }] }
    })
    setScreen('feedback')
  }, [])

  const handleNextQuestion = useCallback(() => {
    setActiveSession(prev => {
      if (!prev) return prev
      const nextIndex = prev.index + 1
      if (nextIndex >= prev.questions.length) {
        completeSession(getTodayKey(), prev.key, prev.results)
        setTimeout(() => setScreen('sessions'), 0)
        return prev
      }
      setTimeout(() => setScreen('question'), 0)
      return { ...prev, index: nextIndex }
    })
  }, [completeSession])

  // 学年未選択 → トップ
  if (grade === null) {
    return <GradeSelectScreen onSelect={handleSelectGrade} />
  }

  if (screen === 'home') {
    return (
      <HomeScreen
        progress={progress}
        grade={grade}
        sessionTypes={sessionTypes}
        onStartSessions={() => setScreen('sessions')}
        onOpenParent={() => setScreen('parent')}
        onChangeGrade={() => setGrade(null)}
      />
    )
  }

  if (screen === 'sessions') {
    return (
      <SessionsScreen
        progress={progress}
        sessionTypes={sessionTypes}
        onSelectSession={startSession}
        onBack={() => setScreen('home')}
      />
    )
  }

  if (screen === 'question' && activeSession) {
    const q = activeSession.questions[activeSession.index]
    return (
      <QuestionScreen
        key={q.id}
        question={q}
        index={activeSession.index}
        total={activeSession.questions.length}
        onAnswer={handleAnswer}
      />
    )
  }

  if (screen === 'feedback' && lastResult && activeSession) {
    const isLast = activeSession.index + 1 >= activeSession.questions.length
    return (
      <FeedbackScreen
        question={lastResult.question}
        isCorrect={lastResult.isCorrect}
        selected={lastResult.selected}
        isLast={isLast}
        onNext={handleNextQuestion}
      />
    )
  }

  if (screen === 'parent') {
    return (
      <ParentScreen
        progress={progress}
        sessionTypes={sessionTypes}
        onBack={() => setScreen('home')}
        onReset={resetProgress}
      />
    )
  }

  return null
}
