import { useEffect } from 'react'

export default function Modal({ show, onClose }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Закрыть">✕</button>
        <p className="modal-time">{show.time} · {show.age}+</p>
        <h2>{show.title}</h2>
        <p>{show.about}</p>
        <p className="muted">Билет {show.price} ₽, свободно {show.seats - show.sold} из {show.seats} мест.</p>
        <button className="btn" onClick={onClose}>Понятно</button>
      </div>
    </div>
  )
}
