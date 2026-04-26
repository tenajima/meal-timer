let audioCtx = null

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)()
  }
  return audioCtx
}

// ユーザー操作時にAudioContextを初期化（ブラウザ制限対応）
export function initAudio() {
  getAudioContext()
}

function playBeep(ctx, startTime, frequency, duration) {
  const oscillator = ctx.createOscillator()
  const gainNode = ctx.createGain()

  oscillator.connect(gainNode)
  gainNode.connect(ctx.destination)

  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(frequency, startTime)

  gainNode.gain.setValueAtTime(0.8, startTime)
  gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration)

  oscillator.start(startTime)
  oscillator.stop(startTime + duration)
}

export function playAlarm() {
  const ctx = getAudioContext()
  if (ctx.state === 'suspended') {
    ctx.resume()
  }

  const now = ctx.currentTime
  // 3回ビープ音を鳴らす（880Hz, 各0.4秒, 0.6秒おき）
  for (let i = 0; i < 3; i++) {
    playBeep(ctx, now + i * 0.6, 880, 0.4)
  }
}
