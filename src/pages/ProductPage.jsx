import { NavLink, Outlet, useNavigate, useOutletContext, useParams } from 'react-router-dom'
import { SHOWS } from '../data.js'

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const show = SHOWS.find((s) => s.id === Number(id))

  if (!show) {
    return (
      <main className="product-page">
        <section>
          <h2>Сеанс не найден</h2>
          <p className="muted">Сеанса с номером {id} нет в расписании.</p>
          <button className="btn btn-ghost" onClick={() => navigate(-1)}>← Назад</button>
        </section>
      </main>
    )
  }

  const free = show.seats - show.sold

  return (
    <main className="product-page">
      <section>
        <button className="btn btn-ghost back-btn" onClick={() => navigate(-1)}>← Назад</button>
        <p className="modal-time">{show.time} · {show.age}+</p>
        <h1>{show.title}</h1>
        <p className="product-meta">
          Билет <b>{show.price} ₽</b> · свободно {free} из {show.seats} мест
        </p>

        <nav className="tabs">
          <NavLink to="" end>Описание</NavLink>
          <NavLink to="reviews">Отзывы ({show.reviews.length})</NavLink>
        </nav>
        <div className="tab-body">
          <Outlet context={show} />
        </div>
      </section>
    </main>
  )
}

export function ProductDetails() {
  const show = useOutletContext()
  return (
    <>
      <p>{show.about}</p>
      <p className="muted">Продолжительность — {show.duration} минут. Вход за 10 минут до начала.</p>
    </>
  )
}

export function ProductReviews() {
  const show = useOutletContext()
  if (show.reviews.length === 0) return <p className="muted">Отзывов пока нет.</p>
  return (
    <ul className="reviews">
      {show.reviews.map((r) => (
        <li key={r.author}>
          <p>«{r.text}»</p>
          <p className="muted">— {r.author}</p>
        </li>
      ))}
    </ul>
  )
}
