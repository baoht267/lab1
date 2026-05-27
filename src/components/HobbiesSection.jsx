function HobbiesSection({ hobbies }) {
  return (
    <div className="hobbies-section">
      <h2 className="hobbies-section__title">Hobbies</h2>
      <ul className="hobbies-section__list">
        {hobbies.map((hobby) => (
          <li key={hobby} className="hobbies-section__item">
            {hobby}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default HobbiesSection
