export default function ProgressBar({ value, max = 100, label }) {
  const percentage = Math.max(0, Math.min(100, (value / max) * 100))
  return (
    <div className="progress-block">
      {label ? <div className="progress-label">{label}</div> : null}
      <div className="progress-track" aria-label={label || 'Progress'}>
        <div className="progress-fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  )
}
