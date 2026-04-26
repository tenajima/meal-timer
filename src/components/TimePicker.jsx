import { useState } from 'react'
import { initAudio } from '../utils/alarm'

const PRESETS = [
  { label: '10分', seconds: 10 * 60 },
  { label: '15分', seconds: 15 * 60 },
  { label: '20分', seconds: 20 * 60 },
  { label: '30分', seconds: 30 * 60 },
]

export function TimePicker({ onSetTime, disabled }) {
  const [custom, setCustom] = useState('')

  const handlePreset = (seconds) => {
    initAudio()
    onSetTime(seconds)
  }

  const handleCustom = () => {
    const mins = parseInt(custom, 10)
    if (mins > 0 && mins <= 120) {
      initAudio()
      onSetTime(mins * 60)
      setCustom('')
    }
  }

  return (
    <div className="time-picker">
      <div className="presets">
        {PRESETS.map(({ label, seconds }) => (
          <button
            key={label}
            className="preset-btn"
            onClick={() => handlePreset(seconds)}
            disabled={disabled}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="custom-input">
        <input
          type="number"
          min="1"
          max="120"
          placeholder="分"
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          disabled={disabled}
          className="custom-field"
        />
        <button
          onClick={handleCustom}
          disabled={disabled || !custom}
          className="custom-btn"
        >
          セット
        </button>
      </div>
    </div>
  )
}
