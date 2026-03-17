import { useState } from 'react'

const PIN = '1234'

export default function ParentScreen({ progress, sessionTypes, onBack, onReset }) {
  const [input, setInput]               = useState('')
  const [unlocked, setUnlocked]         = useState(false)
  const [error, setError]               = useState('')
  const [confirmReset, setConfirmReset] = useState(false)

  const tryPin = () => {
    if (input === PIN) { setUnlocked(true); setError('') }
    else { setError('PINが ちがいます'); setInput('') }
  }

  if (!unlocked) {
    return (
      <div className="screen parent-pin-screen">
        <button className="btn-back" onClick={onBack}>← もどる</button>
        <h2>保護者メニュー</h2>
        <p>PIN番号を 入れてください</p>
        <div className="pin-display">{input.replace(/./g,'●')}</div>
        {error && <p className="pin-error">{error}</p>}
        <div className="numpad-keys">
          {['7','8','9','4','5','6','1','2','3'].map(k => (
            <button key={k} className="numpad-key"
              onClick={() => input.length < 4 && setInput(p => p+k)}>{k}</button>
          ))}
          <button className="numpad-key numpad-del" onClick={() => setInput(p => p.slice(0,-1))}>⌫</button>
          <button className="numpad-key" onClick={() => input.length < 4 && setInput(p => p+'0')}>0</button>
          <button className="numpad-key numpad-ok" onClick={tryPin}>OK</button>
        </div>
        <p className="pin-hint">（初期PIN: 1234）</p>
      </div>
    )
  }

  const { days, castleLevel, totalSessions, mistakeBank } = progress
  const dayKeys = Object.keys(days).sort()
  const totalTypes = sessionTypes.length

  const subjectStats = sessionTypes.map(s => {
    let correct = 0, total = 0
    dayKeys.forEach(dk => {
      const sess = days[dk].sessions[s.key]
      if (sess) { correct += sess.correct; total += sess.total }
    })
    return { ...s, correct, total, rate: total > 0 ? Math.round(correct/total*100) : null }
  })

  return (
    <div className="screen parent-screen">
      <div className="screen-header">
        <button className="btn-back" onClick={onBack}>← もどる</button>
        <h2>👤 保護者メニュー</h2>
      </div>

      <div className="parent-summary">
        <div className="summary-card">
          <p className="summary-num">{castleLevel}</p>
          <p className="summary-label">お城レベル</p>
        </div>
        <div className="summary-card">
          <p className="summary-num">{totalSessions}</p>
          <p className="summary-label">完了クエスト数</p>
        </div>
        <div className="summary-card">
          <p className="summary-num">{dayKeys.length}</p>
          <p className="summary-label">学習した日数</p>
        </div>
      </div>

      <div className="parent-section">
        <h3>科目別 正答率</h3>
        {subjectStats.map(s => (
          <div key={s.key} className="stat-row">
            <span className="stat-emoji">{s.emoji}</span>
            <span className="stat-label">{s.label}</span>
            <div className="stat-bar-wrap">
              <div
                className={`stat-bar ${s.rate !== null && s.rate < 60 ? 'stat-bar--low' : ''}`}
                style={{ width: s.rate !== null ? `${s.rate}%` : '0%' }}
              />
            </div>
            <span className="stat-pct">
              {s.rate !== null ? `${s.rate}%` : '未実施'}
            </span>
          </div>
        ))}
      </div>

      <div className="parent-section">
        <h3>14日間 カレンダー</h3>
        <div className="calendar-grid">
          {Array.from({ length: 14 }, (_, i) => {
            const dk    = dayKeys[i]
            const data  = dk ? days[dk] : null
            const count = data ? Object.keys(data.sessions).length : 0
            return (
              <div key={i} className={`cal-cell ${count >= totalTypes ? 'cal-full' : count > 0 ? 'cal-part' : 'cal-empty'}`}>
                <span className="cal-day">{i+1}日目</span>
                {dk && <span className="cal-count">{count}/{totalTypes}</span>}
              </div>
            )
          })}
        </div>
      </div>

      {mistakeBank.length > 0 && (
        <div className="parent-section">
          <h3>つまずき問題（直近）</h3>
          <p className="mistake-count">問題ID: {mistakeBank.slice(-10).join(', ')}</p>
        </div>
      )}

      <div className="parent-section">
        <h3>データ管理</h3>
        {!confirmReset ? (
          <button className="btn-danger" onClick={() => setConfirmReset(true)}>
            学習データを リセット
          </button>
        ) : (
          <div className="reset-confirm">
            <p>本当に リセットしますか？</p>
            <button className="btn-danger" onClick={() => { onReset(); setConfirmReset(false); onBack() }}>
              はい・リセットする
            </button>
            <button className="btn-secondary" onClick={() => setConfirmReset(false)}>やめる</button>
          </div>
        )}
      </div>
    </div>
  )
}
