import FeatureCard from './FeatureCard.jsx'
import { FEATURES } from '../data.js'

export default function Features({ favorites, onToggle }) {
  return (
    <section className="features" id="about">
      {FEATURES.map((f) => (
        <FeatureCard
          key={f.id}
          title={f.title}
          text={f.text}
          isFavorite={favorites.includes(f.title)}
          onToggle={onToggle}
        />
      ))}
    </section>
  )
}
