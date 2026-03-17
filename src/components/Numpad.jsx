export default function Numpad({ value, onChange, onConfirm }) {
  const press = (key) => {
    if (key === 'del') {
      onChange(value.slice(0, -1))
    } else {
      if (value.length >= 4) return
      onChange(value + key)
    }
  }

  return (
    <div className="numpad">
      <div className="numpad-display">
        {value === '' ? <span className="numpad-placeholder">？</span> : value}
      </div>
      <div className="numpad-keys">
        {['7','8','9','4','5','6','1','2','3'].map(k => (
          <button key={k} className="numpad-key" onClick={() => press(k)}>{k}</button>
        ))}
        <button className="numpad-key numpad-del" onClick={() => press('del')}>⌫</button>
        <button className="numpad-key" onClick={() => press('0')}>0</button>
        <button
          className="numpad-key numpad-ok"
          onClick={onConfirm}
          disabled={value === ''}
        >OK</button>
      </div>
    </div>
  )
}
