import { useState, useEffect } from 'react'
import Numpad from '../components/Numpad'

export default function QuestionScreen({ question, index, total, onAnswer }) {
  const [selected, setSelected]   = useState(null)
  const [inputVal, setInputVal]   = useState('')
  const [confirmed, setConfirmed] = useState(false)

  useEffect(() => {
    setSelected(null)
    setInputVal('')
    setConfirmed(false)
  }, [question.id])

  const type = question.type

  const handleChoice = (choice) => {
    if (confirmed) return
    setSelected(choice)
    setConfirmed(true)
    const correct = (choice === question.answer)
    onAnswer({ questionId: question.id, correct, selected: choice })
  }

  const handleNumConfirm = () => {
    if (!inputVal || confirmed) return
    setConfirmed(true)
    const correct = (parseInt(inputVal) === question.answer)
    onAnswer({ questionId: question.id, correct, selected: inputVal })
  }

  // ── Render mode detection (property-based) ──────────────────────────
  // Column arithmetic + numpad: has num1/num2 and NOT a choice question
  const isCalcNumpad = question.num1 != null && !question.isChoice
  // Formula display + choices: has num1/num2 and IS a choice question (no text)
  const isNumChoice  = question.isChoice && question.num1 != null && !question.question

  const getCalcOp = () => {
    if (type === 'addition')       return '＋'
    if (type === 'subtraction')    return '－'
    if (type === 'multiply_calc')  return '×'
    if (type === 'division')       return '÷'
    return '×'
  }

  return (
    <div className="screen question-screen">
      {/* 進捗バー */}
      <div className="progress-bar-wrap">
        <div className="progress-bar" style={{ width: `${(index / total) * 100}%` }} />
      </div>
      <p className="q-counter">{index + 1} / {total}</p>

      {/* 問題エリア */}
      <div className="question-area">

        {/* 漢字よみ */}
        {type === 'kanji_read' && (
          <>
            <p className="q-instruction">よみかたを えらぼう</p>
            <div className="kanji-display">{question.kanji}</div>
          </>
        )}

        {/* 漢字かき */}
        {type === 'kanji_write' && (
          <>
            <p className="q-instruction">「{question.reading}」の 漢字は どれ？</p>
            {question.hint && <p className="q-hint">（{question.hint}）</p>}
          </>
        )}

        {/* 九九（2年生・選択式） */}
        {type === 'multiplication' && (
          <>
            <p className="q-instruction">答えを えらぼう</p>
            <div className="mult-display">
              {question.num1} × {question.num2} ＝ ？
            </div>
          </>
        )}

        {/* 文章読解 */}
        {type === 'reading' && (
          <>
            <div className="passage-box">
              {question.passage.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
            <p className="q-text">{question.q}</p>
          </>
        )}

        {/* ひっ算・かけ算・わり算（縦算＋テンキー） */}
        {isCalcNumpad && (
          <>
            <p className="q-instruction">答えを 入力しよう</p>
            <div className="calc-display">
              <div className="calc-num top">{question.num1}</div>
              <div className="calc-op">
                {getCalcOp()} {question.num2}
              </div>
              <div className="calc-line" />
            </div>
          </>
        )}

        {/* 大きな数の計算（選択式・式あり） */}
        {isNumChoice && (
          <>
            <p className="q-instruction">答えを えらぼう</p>
            <div className="mult-display">
              {question.num1} {type === 'division' ? '÷' : '×'} {question.num2} ＝ ？
            </div>
          </>
        )}

        {/* テキスト問題（ローマ字・理科・社会・小数・分数・図形・文章題など） */}
        {question.question && (
          <>
            <p className="q-instruction">正しいものを えらぼう</p>
            <p className="q-text">{question.question}</p>
          </>
        )}

      </div>

      {/* 回答エリア */}
      {isCalcNumpad ? (
        <Numpad value={inputVal} onChange={setInputVal} onConfirm={handleNumConfirm} />
      ) : (
        <div className="choices">
          {(question.choices || []).map(c => {
            let cls = 'choice-btn'
            if (confirmed) {
              if (c === question.answer)  cls += ' correct'
              else if (c === selected)   cls += ' wrong'
            }
            return (
              <button key={c} className={cls} onClick={() => handleChoice(c)}>
                {c}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
