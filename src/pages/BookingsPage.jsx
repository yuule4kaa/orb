import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api.js'

const EMPTY = { customer_name: '', group_type: 'семья', visit_date: '', people_count: '', status: 'новая', total_price: '' }
const GROUPS = ['семья', 'школа', 'компания']
const STATUSES = ['новая', 'подтверждена', 'отменена']

function toBody(form) {
  return {
    ...form,
    people_count: form.people_count === '' ? '' : Number(form.people_count),
    total_price: form.total_price === '' || form.total_price == null ? '' : Number(form.total_price),
  }
}

function BookingFields({ form, onChange }) {
  return (
    <>
      <input name="customer_name" placeholder="Клиент или группа" value={form.customer_name} onChange={onChange} />
      <select name="group_type" value={form.group_type} onChange={onChange}>
        {GROUPS.map((g) => <option key={g}>{g}</option>)}
      </select>
      <input name="visit_date" type="date" value={form.visit_date} onChange={onChange} />
      <input name="people_count" type="number" min="1" placeholder="Человек" value={form.people_count} onChange={onChange} />
      <select name="status" value={form.status} onChange={onChange}>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>
      <input name="total_price" type="number" min="0" placeholder="Сумма, ₽" value={form.total_price ?? ''} onChange={onChange} />
    </>
  )
}

export default function BookingsPage({ user }) {
  const [bookings, setBookings] = useState([])
  const [error, setError] = useState('')
  const [form, setForm] = useState(EMPTY)
  const [editing, setEditing] = useState(null)

  async function load() {
    try {
      setBookings(await api('/bookings'))
      setError('')
    } catch (e) {
      setError(e.message)
    }
  }

  useEffect(() => { load() }, [user])

  const change = (setter, state) => (e) => setter({ ...state, [e.target.name]: e.target.value })
  const check = (f) => (!f.customer_name.trim() || !f.visit_date || !f.people_count
    ? 'Заполните клиента, дату и количество человек' : '')

  async function handleAdd(e) {
    e.preventDefault()
    const msg = check(form)
    if (msg) return setError(msg)
    try {
      await api('/bookings', { method: 'POST', body: toBody(form) })
      setForm(EMPTY)
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  async function saveEdit(e) {
    e.preventDefault()
    const msg = check(editing)
    if (msg) return setError(msg)
    try {
      await api(`/bookings/${editing.id}`, { method: 'PUT', body: toBody(editing) })
      setEditing(null)
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  async function remove(b) {
    if (!confirm(`Удалить бронирование «${b.customer_name}»?`)) return
    try {
      await api(`/bookings/${b.id}`, { method: 'DELETE' })
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  if (!user) {
    return (
      <main className="crud-page">
        <section>
          <h2>Мои брони</h2>
          <p className="muted"><Link to="/login">Войдите</Link> или <Link to="/register">зарегистрируйтесь</Link>, чтобы бронировать сеансы.</p>
        </section>
      </main>
    )
  }

  return (
    <main className="crud-page">
      <section>
        <h2>Мои брони</h2>
        
        <form className="crud-form" onSubmit={handleAdd}>
          <BookingFields form={form} onChange={change(setForm, form)} />
          <button className="btn" type="submit">Забронировать</button>
        </form>
        {error && <p className="status-error">{error}</p>}
        {bookings.length === 0 && <p className="muted">Броней пока нет.</p>}

        <div className="booking-list">
          {bookings.map((b) => (
            <article key={b.id} className={'booking-card status-' + b.status}>
              <div>
                <h3>{b.customer_name}</h3>
                <p className="muted">
                  {new Date(b.visit_date).toLocaleDateString('ru-RU')} · {b.group_type} · {b.people_count} чел.
                  {b.total_price != null && ` · ${b.total_price} ₽`}
                </p>
              </div>
              <span className="booking-status">{b.status}</span>
              <div className="actions">
                <button className="btn btn-ghost" onClick={() => setEditing({ ...b })}>Изменить</button>
                <button className="btn btn-danger" onClick={() => remove(b)}>Удалить</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {editing && (
        <div className="modal-backdrop" onClick={() => setEditing(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setEditing(null)} aria-label="Закрыть">✕</button>
            <h2>Бронирование №{editing.id}</h2>
            <form className="crud-form vertical" onSubmit={saveEdit}>
              <BookingFields form={editing} onChange={change(setEditing, editing)} />
              <button className="btn" type="submit">Сохранить</button>
            </form>
          </div>
        </div>
      )}
    </main>
  )
}
