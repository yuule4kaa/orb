import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase.js'

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState(null)
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setBusy(true)
    const { data, error } = isRegister
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password })
    setBusy(false)

    if (error) {
      setStatus({ ok: false, text: error.message })
    } else if (isRegister && !data.session) {
      setStatus({ ok: true, text: 'Письмо для подтверждения отправлено на ' + email })
    } else {
      navigate('/bookings')
    }
  }

  return (
    <main className="about-page">
      <section className="auth">
        <h1>{isRegister ? 'Регистрация' : 'Вход'}</h1>
        <form className="crud-form vertical" onSubmit={handleSubmit}>
          <input type="email" autoComplete="email" required placeholder="Email" aria-label="Email"
            value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" autoComplete={isRegister ? 'new-password' : 'current-password'} required
            minLength={6} placeholder="Пароль (не меньше 6 символов)" aria-label="Пароль"
            value={password} onChange={(e) => setPassword(e.target.value)} />
          <button className="btn" type="submit" disabled={busy}>
            {isRegister ? 'Зарегистрироваться' : 'Войти'}
          </button>
        </form>
        {status && <p className={status.ok ? 'status-ok' : 'status-error'}>{status.text}</p>}
        <p className="muted">
          {isRegister
            ? <>Уже есть аккаунт? <Link to="/login">Войти</Link></>
            : <>Нет аккаунта? <Link to="/register">Зарегистрироваться</Link></>}
        </p>
      </section>
    </main>
  )
}
