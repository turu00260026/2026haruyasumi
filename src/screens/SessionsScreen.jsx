import { getTodayKey } from './HomeScreen'

export default function SessionsScreen({ progress, sessionTypes, onSelectSession, onBack }) {
  const todayKey  = getTodayKey()
  const todayData = progress.days[todayKey] || { sessions: {} }

  return (
    <div className="screen sessions-screen">
      <div className="screen-header">
        <button className="btn-back" onClick={onBack}>← もどる</button>
        <h2>クエストを えらぼう</h2>
      </div>

      <p className="sessions-hint">すきな じゅんばんで やってOK！</p>

      <div className="sessions-list">
        {sessionTypes.map(s => {
          const done   = !!todayData.sessions[s.key]
          const result = todayData.sessions[s.key]
          return (
            <button
              key={s.key}
              className={`session-card ${done ? 'session-card--done' : ''}`}
              onClick={() => onSelectSession(s.key)}
            >
              <span className="session-card-emoji">{s.emoji}</span>
              <div className="session-card-info">
                <span className="session-card-name">{s.label}</span>
                <span className="session-card-count">{s.count}もん・やく10分</span>
                {done && result && (
                  <span className="session-card-score">
                    ⭐ {result.correct}/{result.total} せいかい
                  </span>
                )}
              </div>
              {done
                ? <span className="session-card-status done">✅</span>
                : <span className="session-card-status todo">▶</span>
              }
            </button>
          )
        })}
      </div>
    </div>
  )
}
