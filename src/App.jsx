import { useTimer } from './hooks/useTimer'
import { CircularTimer } from './components/CircularTimer'
import { TimePicker } from './components/TimePicker'
import { Controls } from './components/Controls'
import './App.css'

function App() {
  const { remaining, totalSeconds, status, progress, setTime, start, pause, reset } = useTimer()

  return (
    <div className="app">
      <h1 className="app-title">ごはんタイマー</h1>
      <CircularTimer progress={progress} status={status} totalSeconds={totalSeconds} />
      <Controls
        status={status}
        onStart={start}
        onPause={pause}
        onReset={reset}
      />
      <TimePicker
        onSetTime={setTime}
        disabled={status === 'running'}
      />
    </div>
  )
}

export default App
