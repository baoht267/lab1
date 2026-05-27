function ProfileInfo({ studentId, className, major }) {
  const infoItems = [
    { label: 'Student ID:', value: studentId },
    { label: 'Class:', value: className },
    { label: 'Major:', value: major },
  ]

  return (
    <div className="profile-card__info-list">
      {infoItems.map((item) => (
        <p key={item.label} className="profile-card__info-item">
          <span className="profile-card__info-label">{item.label}</span>
          <span className="profile-card__info-value">{item.value}</span>
        </p>
      ))}
    </div>
  )
}

export default ProfileInfo
