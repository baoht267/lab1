import avatarImg from '../assets/avatar.jpg'
import HobbiesSection from './HobbiesSection'
import LikeSection from './LikeSection'
import ProfileInfo from './ProfileInfo'
import StatusSection from './StatusSection'

function ProfileCard({ isDarkMode, isOnline, likes, student, onLike, onToggleStatus }) {
  const { name, studentId, className, major, hobbies } = student
  const cardClassName = `profile-card ${isDarkMode ? 'profile-card--dark' : ''}`

  return (
    <div className={cardClassName}>
      <img src={avatarImg} alt={name} className="profile-card__avatar" />
      <h1 className="profile-card__name">{name}</h1>
      <ProfileInfo studentId={studentId} className={className} major={major} />
      <StatusSection isOnline={isOnline} onToggle={onToggleStatus} />
      <HobbiesSection hobbies={hobbies} />
      <LikeSection likes={likes} onLike={onLike} />
    </div>
  )
}

export default ProfileCard
