function StatusSection({ isOnline, onToggle }) {
  const statusBadgeClassName = `status-badge ${isOnline ? 'status-badge--online' : 'status-badge--offline'}`
  const buttonClassName = `toggle-btn ${isOnline ? 'toggle-btn--offline' : 'toggle-btn--online'}`

  return (
    <>
      <div className={statusBadgeClassName}>
        <span className="status-badge__dot" />
        {isOnline ? 'Online' : 'Offline'}
      </div>
      <button className={buttonClassName} onClick={onToggle}>
        {isOnline ? 'Go Offline' : 'Go Online'}
      </button>
    </>
  )
}

export default StatusSection
