import { CASTLE_GRID } from '../data/castle'

export default function Castle({ level }) {
  return (
    <div className="castle-wrap">
      <div className="castle-grid">
        {CASTLE_GRID.map((row, ri) => {
          const revealed = row.day <= level
          return (
            <div key={ri} className={`castle-row ${revealed ? 'revealed' : 'hidden'}`}>
              {row.cells.map((cell, ci) => (
                <span key={ci} className="castle-cell">
                  {revealed ? cell : '　'}
                </span>
              ))}
            </div>
          )
        })}
      </div>
      <p className="castle-label">
        {level === 0
          ? 'クエストを クリアすると　お城が　たつよ！'
          : level < 14
          ? `🏗️ お城 けんせつ中… ${level}/14`
          : '🎆 お城　かんせい！　おめでとう！ 🎆'}
      </p>
    </div>
  )
}
