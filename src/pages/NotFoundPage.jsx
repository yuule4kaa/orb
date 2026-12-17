import { Link, useLocation } from 'react-router-dom'

export default function NotFoundPage() {
  const { pathname } = useLocation()
  return (
    <main className="not-found">
      <section>
        <div className="orbit" aria-hidden="true"><span className="planet"></span></div>
        <h1>404 — страница не найдена</h1>
        <p className="muted">Адреса <code>{pathname}</code> нет на нашей звёздной карте.</p>
        <Link to="/" className="btn">Вернуться на главную</Link>
      </section>
    </main>
  )
}
