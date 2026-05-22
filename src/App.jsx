import { useState } from 'react'
import avatarImg from './assets/avatar.jpg'
import './App.css'

const student = {
  name: 'Hoàng Tân Bảo',
  studentId: 'He186823',
  className: 'SE2009',
  major: 'Software Engineering',
  hobbies: ['Coding', 'Reading', 'Traveling','Child', 'Music'],
  initials: 'HTB',
}

function App() {
  const [isOnline, setIsOnline] = useState(true)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [likes, setLikes] = useState(0)

  const { name, studentId, className, major, hobbies } = student

  const toggleStatus = () => setIsOnline((prev) => !prev)
  const toggleDarkMode = () => setIsDarkMode((prev) => !prev)
  const handleLike = () => setLikes((prev) => prev + 1)

  return (
    <div className={`app-wrapper ${isDarkMode ? 'dark' : 'light'}`}>
      <button className="dark-mode-btn" onClick={toggleDarkMode}>
        {isDarkMode ? 'Light Mode' : 'Dark Mode'}
      </button>

      <div className={`profile-card ${isDarkMode ? 'dark' : ''}`}>
        <img src={avatarImg} alt={name} className="avatar" />

        <h1 className="student-name">{name}</h1>

        <div className="info-list">
          <p>
            <span className="label">Student ID:</span> {studentId}
          </p>
          <p>
            <span className="label">Class:</span> {className}
          </p>
          <p>
            <span className="label">Major:</span> {major}
          </p>
        </div>

        <div className={`status-badge ${isOnline ? 'online' : 'offline'}`}>
          <span className="status-dot" />
          {isOnline ? 'Online' : 'Offline'}
        </div>

        <button
          className={`toggle-btn ${isOnline ? 'btn-offline' : 'btn-online'}`}
          onClick={toggleStatus}
        >
          {isOnline ? 'Go Offline' : 'Go Online'}
        </button>

        <div className="hobbies-section">
          <h2>Hobbies</h2>
          <ul className="hobbies-list">
            {hobbies.map((hobby, index) => (
              <li key={index} className="hobby-item">
                {hobby}
              </li>
            ))}
          </ul>
        </div>

        <div className="like-section">
          <button className="like-btn" onClick={handleLike}>
            Like
          </button>
          <span className="like-count">{likes} {likes === 1 ? 'like' : 'likes'}</span>
        </div>
      </div>
    </div>
  )
}

export default App
