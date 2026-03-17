export default function FeedbackScreen({ question, isCorrect, selected, onNext, isLast }) {
  const msg = isCorrect
    ? (question.feedback?.ok || '正解！')
    : (question.feedback?.ng || 'もう一度 考えてみよう！')

  const type = question.type
  const isCalc     = type === 'addition' || type === 'subtraction'
  const isMult     = type === 'multiplication'
  const isCalcCol  = (type === 'multiply_calc' || type === 'division') &&
                     question.num1 != null && !question.isChoice

  return (
    <div className="screen feedback-screen">
      <div className={`feedback-banner ${isCorrect ? 'correct' : 'wrong'}`}>
        {isCorrect
          ? <span className="feedback-icon">⭐</span>
          : <span className="feedback-icon">💥</span>}
        <span className="feedback-title">
          {isCorrect ? 'せいかい！' : 'ざんねん…'}
        </span>
      </div>

      {/* 正しい答えの表示 */}
      <div className="feedback-answer-box">

        {/* ひっ算（足し算・引き算） */}
        {isCalc && (
          <div className="calc-display correct-answer">
            <div className="calc-num top">{question.num1}</div>
            <div className="calc-op">
              {type === 'addition' ? '＋' : '－'} {question.num2}
            </div>
            <div className="calc-line" />
            <div className="calc-result">＝ {question.answer}</div>
          </div>
        )}

        {/* 九九 */}
        {isMult && (
          <p className="answer-display">
            {question.num1} × {question.num2} ＝ <strong>{question.answer}</strong>
          </p>
        )}

        {/* かけ算・わり算 縦算 */}
        {isCalcCol && (
          <div className="calc-display correct-answer">
            <div className="calc-num top">{question.num1}</div>
            <div className="calc-op">
              {type === 'multiply_calc' ? '×' : '÷'} {question.num2}
            </div>
            <div className="calc-line" />
            <div className="calc-result">
              ＝ {question.answer}
              {question.hasRemainder ? ` あまり ${question.remainder}` : ''}
            </div>
          </div>
        )}

        {/* 漢字よみ */}
        {type === 'kanji_read' && (
          <div className="kanji-answer">
            <span className="kanji-display small">{question.kanji}</span>
            <span className="arrow">＝</span>
            <span className="reading-answer">{question.answer}</span>
          </div>
        )}

        {/* 漢字かき */}
        {type === 'kanji_write' && (
          <p className="answer-display">
            「{question.reading}」＝ <strong>{question.answer}</strong>
          </p>
        )}

        {/* 文章読解 */}
        {type === 'reading' && !isCorrect && (
          <p className="answer-display">
            正しい 答え：<strong>{question.answer}</strong>
          </p>
        )}

        {/* その他（ローマ字・理科・社会・小数・分数・選択式計算など） */}
        {!isCalc && !isMult && !isCalcCol &&
          type !== 'kanji_read' && type !== 'kanji_write' && type !== 'reading' &&
          !isCorrect && (
          <p className="answer-display">
            正しい 答え：<strong>{question.answer}</strong>
          </p>
        )}

      </div>

      {/* 解説 */}
      <div className="feedback-explanation">
        <p>{msg}</p>
      </div>

      {/* 次へボタン */}
      <button className="btn-primary btn-huge" onClick={onNext}>
        {isLast ? 'クエスト クリア！ 🎉' : 'つぎの もんだいへ ▶'}
      </button>
    </div>
  )
}
