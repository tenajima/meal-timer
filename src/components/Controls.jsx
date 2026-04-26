export function Controls({ status, onStart, onPause, onReset }) {
  return (
    <div className="controls">
      {status === 'running' ? (
        <button className="ctrl-btn pause" onClick={onPause}>
          一時停止
        </button>
      ) : (
        <button
          className="ctrl-btn start"
          onClick={onStart}
          disabled={status === 'finished'}
        >
          {status === 'paused' ? '再開' : 'スタート'}
        </button>
      )}
      <button
        className="ctrl-btn reset"
        onClick={onReset}
        disabled={status === 'idle'}
      >
        リセット
      </button>
    </div>
  )
}
