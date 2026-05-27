function LikeSection({ likes, onLike }) {
  return (
    <div className="like-section">
      <button className="like-section__button" onClick={onLike}>
        Like
      </button>
      <span className="like-section__count">
        {likes} {likes === 1 ? 'like' : 'likes'}
      </span>
    </div>
  )
}

export default LikeSection
