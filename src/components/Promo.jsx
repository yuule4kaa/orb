import { useEffect, useState } from 'react'

const DURATION = 300

export default function Promo() {
  const [secondsLeft, setSecondsLeft] = useState(DURATION)

  useEffect(() => {
    if (secondsLeft <= 0) return
    const id = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000)
    return () => clearTimeout(id)
  }, [secondsLeft])

  const ended = secondsLeft <= 0
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const ss = String(secondsLeft % 60).padStart(2, '0')

  return (
    <section className="promo">
      <div className="promo-card">
        <span className={ended ? 'badge badge-ended' : 'badge'}>
          {ended ? 'Акция завершена' : 'Новинка'}
        </span>
        <h2>Ночь метеоров</h2>
        <p>12 августа — сеанс до полуночи и выезд на смотровую площадку к пику Персеид.</p>
        {!ended && (
          <p className="promo-timer-line">
            Скидка 20 % на бронь ещё <span id="promo-timer">{mm}:{ss}</span>
          </p>
        )}
        <div className="progress">
          <div className="progress-bar" style={{ width: `${(secondsLeft / DURATION) * 100}%` }} />
        </div>
      </div>
    </section>
  )
}
