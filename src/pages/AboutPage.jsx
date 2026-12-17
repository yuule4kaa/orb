import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AboutPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    if (!email.includes('@')) {
      setError('Введите email, например you@example.com')
      return
    }
    navigate('/')
  }

  return (
    <main className="about-page">
      <section>
        <h1>О планетарии</h1>
        <p>
          «Орбита» открылась в 2019 году. Под куполом диаметром 18 метров помещаются
          120 зрителей, проектор показывает 9 000 звёзд. На крыше — обсерватория
          с телескопом-рефрактором, куда после вечерних сеансов поднимаются гости.
        </p>
        <h2>Афиша на почту</h2>
        <p className="muted">Раз в месяц присылаем расписание и даты астрономических событий.</p>
        <form className="subscribe" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="sub-email">Ваш email</label>
            <input
              id="sub-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError('') }}
            />
          </div>
          <button type="submit" className="btn">Подписаться</button>
        </form>
        {error && <p className="status-error">{error}</p>}
      </section>
    </main>
  )
}
