import { useNavigate } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import Features from '../components/Features.jsx'
import Favorites from '../components/Favorites.jsx'
import Program from '../components/Program.jsx'
import Promo from '../components/Promo.jsx'
import BookingForm from '../components/BookingForm.jsx'
import { SHOWS } from '../data.js'

export default function HomePage({ favorites, onToggle, onOpenModal }) {
  const navigate = useNavigate()

  return (
    <main>
      <Hero onOpen={() => onOpenModal(SHOWS[3])} onShows={() => navigate('/catalog')} />
      <Features favorites={favorites} onToggle={onToggle} />
      <Favorites favorites={favorites} onRemove={onToggle} />
      <Program />
      <Promo />
      <BookingForm />
    </main>
  )
}
