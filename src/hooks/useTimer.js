import { useState, useEffect, useRef, useCallback } from 'react'
import { playAlarm } from '../utils/alarm'

export function useTimer() {
  const [totalSeconds, setTotalSeconds] = useState(15 * 60) // デフォルト15分
  const [remaining, setRemaining] = useState(15 * 60)
  const [status, setStatus] = useState('idle') // idle | running | paused | finished
  const intervalRef = useRef(null)

  const clearTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  useEffect(() => {
    if (status === 'running') {
      intervalRef.current = setInterval(() => {
        setRemaining((prev) => {
          if (prev <= 1) {
            clearTimer()
            setStatus('finished')
            playAlarm()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return clearTimer
  }, [status])

  const setTime = useCallback((seconds) => {
    clearTimer()
    setTotalSeconds(seconds)
    setRemaining(seconds)
    setStatus('idle')
  }, [])

  const start = useCallback(() => {
    if (status === 'idle' || status === 'paused') {
      setStatus('running')
    }
  }, [status])

  const pause = useCallback(() => {
    if (status === 'running') {
      clearTimer()
      setStatus('paused')
    }
  }, [status])

  const reset = useCallback(() => {
    clearTimer()
    setRemaining(totalSeconds)
    setStatus('idle')
  }, [totalSeconds])

  const progress = totalSeconds > 0 ? remaining / totalSeconds : 0

  return { remaining, totalSeconds, status, progress, setTime, start, pause, reset }
}
