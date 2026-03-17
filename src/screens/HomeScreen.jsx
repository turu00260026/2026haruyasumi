import Castle from '../components/Castle'

export default function HomeScreen({ progress, grade, sessionTypes, onStartSessions, onOpenParent, onChangeGrade }) {
  const { castleLevel, days, totalSessions } = progress
  const todayKey   = getTodayKey()
  const todayData  = days[todayKey] || { sessions: {} }
  const doneToday  = Object.keys(todayData.sessions).length
  const totalTypes = sessionTypes.length
  const remaining  = totalTypes - (totalSessions % totalTypes || totalTypes)

  return (
    <div className="screen home-screen">
      <div className="home-header">
        <div>
          <h1 className="home-title">⚔️ スティーブの<br />だいぼうけん</h1>
          <button className="grade-change-btn" onClick={onChangeGrade}>
            {grade}年生 ▼
          </button>
        </div>
        <button className="parent-btn" onClick={onOpenParent}>👤</button>
      </div>

      <div className="castle-container">
        <Castle level={castleLevel} />
      </div>

      <div className="today-card">
        <p className="today-label">今日のクエスト</p>
        <div className="session-icons">
          {sessionTypes.map(s => {
            const done = !!todayData.sessions[s.key]
            return (
              <div key={s.key} className={`session-badge ${done ? 'done' : 'todo'}`}>
                <span className="session-badge-emoji">{s.emoji}</span>
                <span className="session-badge-label">{s.label}</span>
                {done && <span className="session-badge-check">✅</span>}
              </div>
            )
          })}
        </div>
        <p className="today-count">{doneToday} / {totalTypes} クエスト クリア</p>
        {doneToday > 0 && doneToday < totalTypes && (
          <p className="castle-next-hint">
            あと {remaining} クエストで お城が 1だん 上がるよ！
          </p>
        )}
        {doneToday >= totalTypes && (
          <p className="all-done-msg">🎉 今日の クエストを 全部 クリア！</p>
        )}
      </div>

      <button className="btn-primary btn-huge" onClick={onStartSessions}>
        クエストを えらぶ ⚔️
      </button>

      <div className="home-footer">
        <p>合計 {totalSessions} クエスト クリア！</p>
      </div>
    </div>
  )
}

export function getTodayKey() {
  const d = new Date()
  return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`
}
