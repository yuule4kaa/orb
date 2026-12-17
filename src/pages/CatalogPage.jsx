import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SHOWS } from '../data.js'

export default function CatalogPage() {
  const [age, setAge] = useState(18)

  const visible = SHOWS.filter((s) => s.age <= age)

  return (
    <main className="shows-page">
      <section>
        <h2>Сеансы сегодня</h2>
        <label className="age-filter">
          Возраст зрителя: <b>{age}</b>
          <input type="range" min="3" max="18" value={age} onChange={(e) => setAge(Number(e.target.value))} />
        </label>

        {visible.length === 0 && <p className="muted">Для этого возраста сеансов нет.</p>}

        <div className="shows-list">
          {visible.map((s) => {
            const fill = Math.round((s.sold / s.seats) * 100)
            return (
              <Link to={`/product/${s.id}`} className="show" key={s.id}>
                <time>{s.time}</time>
                <div className="show-body">
                  <h3>{s.title}</h3>
                  <p className="muted">{s.age}+ · {s.price} ₽ · свободно {s.seats - s.sold} мест</p>
                  <div className="progress">
                    <div
                      className="progress-bar"
                      style={{ width: fill + '%', backgroundColor: fill > 85 ? '#ff6b6b' : 'var(--violet)' }}
                    />
                  </div>
                </div>
                <span className="btn btn-ghost">Подробнее →</span>
              </Link>
            )
          })}
        </div>
      </section>
    </main>
  )
}
