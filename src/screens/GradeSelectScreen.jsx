export default function GradeSelectScreen({ onSelect }) {
  return (
    <div className="screen grade-select-screen">
      <div className="grade-header">
        <h1 className="grade-title">⚔️ スティーブの<br />だいぼうけん</h1>
        <p className="grade-subtitle">はる休み 学しゅう</p>
      </div>

      <div className="castle-preview">
        <div className="castle-preview-emoji">
          🌿🌿🌿🌿🌿🌿🌿🌿🌿<br />
          🌊🌊🌊🌊🌊🌊🌊🌊🌊<br />
          🪨🪨🪨🪨🪨🪨🪨🪨🪨<br />
          🧱🧱🧱🧱🚪🧱🧱🧱🧱<br />
          🗼🪟🗼🧱🏰🧱🗼🪟🗼<br />
          🟫⬛🟫🗼🏰👑🏰🗼🟫⬛🟫<br />
          🚩🏴🚩🏰🌟💎🌟🏰🚩🏴🚩
        </div>
        <p className="castle-preview-text">問題を とくと お城が たつよ！</p>
      </div>

      <p className="grade-prompt">何年生の 問題を やる？</p>

      <div className="grade-buttons">
        <button className="grade-btn grade-btn--2" onClick={() => onSelect(2)}>
          <span className="grade-btn-num">2</span>
          <span className="grade-btn-label">年生</span>
          <div className="grade-btn-subjects">
            <span>漢字・九九・ひっ算・文しょう読解</span>
            <span>6クエスト・約60分</span>
          </div>
        </button>

        <button className="grade-btn grade-btn--3" onClick={() => onSelect(3)}>
          <span className="grade-btn-num">3</span>
          <span className="grade-btn-label">年生</span>
          <div className="grade-btn-subjects">
            <span>漢字・ローマ字・かけ算・わり算・理科・社会</span>
            <span>6クエスト・約70分</span>
          </div>
        </button>
      </div>
    </div>
  )
}
