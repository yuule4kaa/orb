import { useState } from 'react'

const EMPTY = { name: '', email: '', password: '', phone: '', show: '', ticket: '' }

const SHOW_OPTIONS = [
  { value: 'sky', label: 'Звёздное небо' },
  { value: 'mars', label: 'Путешествие к Марсу' },
  { value: 'blackhole', label: 'Чёрные дыры' },
]
const TICKET_OPTIONS = [
  { value: 'adult', label: 'Взрослый' },
  { value: 'child', label: 'Детский' },
]

const FIELDS = [
  { name: 'name', label: 'Имя', type: 'text', placeholder: 'Юлия', auto: 'name' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com', auto: 'email' },
  { name: 'password', label: 'Пароль от личного кабинета', type: 'password', placeholder: 'не короче 6 символов', auto: 'new-password' },
  { name: 'phone', label: 'Телефон', type: 'tel', placeholder: '+7 900 000-00-00', auto: 'tel' },
]

export default function BookingForm() {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState(null)
  const [touched, setTouched] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setTouched(true)
    const empty = FIELDS.filter((f) => form[f.name].trim() === '')
    let error = ''
    if (empty.length > 0) error = 'Заполните поля: ' + empty.map((f) => f.label).join(', ')
    else if (!form.show) error = 'Выберите сеанс'
    else if (!form.ticket) error = 'Выберите вид билета'
    else if (!form.email.includes('@')) error = 'Email должен содержать @'
    else if (form.password.length < 6) error = 'Пароль должен быть не короче 6 символов'

    if (error) {
      setStatus({ ok: false, text: error })
      return
    }
    const show = SHOW_OPTIONS.find((o) => o.value === form.show).label
    setStatus({ ok: true, text: `Заявка отправлена: ${show}. Ждём вас, ${form.name}!` })
    setForm(EMPTY)
    setTouched(false)
  }

  return (
    <section className="form-section" id="tickets">
      <h2>Забронировать билет</h2>
      <form className="form" onSubmit={handleSubmit} noValidate>
        {FIELDS.map((f) => (
          <div className="field" key={f.name}>
            <label htmlFor={f.name} className="required">{f.label}</label>
            <input
              id={f.name}
              name={f.name}
              type={f.type}
              placeholder={f.placeholder}
              autoComplete={f.auto}
              value={form[f.name]}
              onChange={handleChange}
              className={touched && form[f.name].trim() === '' ? 'field-error' : ''}
            />
          </div>
        ))}

        <fieldset className="choice">
          <legend>Сеанс</legend>
          {SHOW_OPTIONS.map((o) => (
            <label key={o.value}>
              <input type="radio" name="show" value={o.value}
                checked={form.show === o.value} onChange={handleChange} /> {o.label}
            </label>
          ))}
        </fieldset>

        <fieldset className="choice">
          <legend>Билет</legend>
          {TICKET_OPTIONS.map((o) => (
            <label key={o.value}>
              <input type="radio" name="ticket" value={o.value}
                checked={form.ticket === o.value} onChange={handleChange} /> {o.label}
            </label>
          ))}
        </fieldset>

        <button type="submit" className="btn">Отправить заявку</button>
        {status && (
          <div className={'form-status ' + (status.ok ? 'status-ok' : 'status-error')}>{status.text}</div>
        )}
      </form>
    </section>
  )
}
