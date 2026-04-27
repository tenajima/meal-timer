export function CircularTimer({ progress, status, totalSeconds }) {
  const size = 300
  const strokeWidth = 40
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - progress)

  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  const timeText = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`

  const isLow = progress <= 0.25 && progress > 0
  const isFinished = status === 'finished'
  const isRunning = status === 'running'

  const arcColor = isFinished ? '#ef4444' : isLow ? '#f97316' : '#6baed6'

  return (
    <div className="timer-wrapper">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="timer-svg"
      >
        {/* 背景トラック */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth={strokeWidth}
        />
        {/* 残り時間アーク */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={arcColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: 'stroke-dashoffset 0.5s ease, stroke 0.3s ease' }}
        />
        {/* 中央テキスト */}
        <text
          x={size / 2}
          y={size / 2}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="48"
          fontWeight="700"
          fontFamily="system-ui, sans-serif"
          fill={isFinished ? '#ef4444' : isRunning ? '#22c55e' : '#374151'}
        >
          {isFinished ? 'おわり！' : timeText}
        </text>
      </svg>
    </div>
  )
}
