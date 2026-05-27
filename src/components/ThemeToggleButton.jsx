function ThemeToggleButton({ isDarkMode, onToggle }) {
  return (
    <button className="dark-mode-btn" onClick={onToggle}>
      {isDarkMode ? 'Light Mode' : 'Dark Mode'}
    </button>
  )
}

export default ThemeToggleButton
