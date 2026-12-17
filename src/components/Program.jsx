import { Link } from 'react-router-dom'
import { SHOWS } from '../data.js'

export default function Program() {
  return (
    <section className="program" id="program">
      <h2>Сегодня под куполом</h2>
      <ol className="schedule">
        {SHOWS.map((s) => (
          <li key={s.id}>
            <time>{s.time}</time> <Link to={`/product/${s.id}`} className="schedule-link">{s.title}</Link>
            {s.age <= 6 && <span className="tag">для детей</span>}
          </li>
        ))}
      </ol>
      <Link to="/catalog" className="btn btn-ghost">Все сеансы и места</Link>
    </section>
  )
}
