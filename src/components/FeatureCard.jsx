import { useState } from 'react'

export default function FeatureCard({ title, text, isFavorite, onToggle }) {
  const [hovered, setHovered] = useState(false)

  return (
    <article
      className={hovered ? 'feature-card selected' : 'feature-card'}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <h3>{title}</h3>
      <p>{text}</p>
      <button className="add-fav-btn" onClick={() => onToggle(title)}>
        {isFavorite ? '★ В избранном' : 'В избранное'}
      </button>
    </article>
  )
}
