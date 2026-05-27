import { useState } from 'react'
import '../App.css'
import ProfileCard from './ProfileCard'
import ThemeToggleButton from './ThemeToggleButton'

const student = {
  name: 'Hoàng Tân Bảo',
  studentId: 'He186823',
  className: 'SE2009',
  major: 'Software Engineering',
  hobbies: ['Coding', 'Reading', 'Traveling', 'Child', 'Music'],
  initials: 'HTB',
}

function StudentProfilePage() {
  const [isOnline, setIsOnline] = useState(true)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [likes, setLikes] = useState(0)
  const wrapperClassName = `app-wrapper ${isDarkMode ? 'app-wrapper--dark' : 'app-wrapper--light'}`

  const toggleStatus = () => setIsOnline((prev) => !prev)
  const toggleDarkMode = () => setIsDarkMode((prev) => !prev)
  const handleLike = () => setLikes((prev) => prev + 1)

  return (
    <div className={wrapperClassName}>
      <ThemeToggleButton isDarkMode={isDarkMode} onToggle={toggleDarkMode} />
      <ProfileCard
        isDarkMode={isDarkMode}
        isOnline={isOnline}
        likes={likes}
        student={student}
        onLike={handleLike}
        onToggleStatus={toggleStatus}
      />
    </div>
  )
}

export default StudentProfilePage
