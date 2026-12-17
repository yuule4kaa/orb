import { useEffect, useState } from 'react'
import { api } from '../api.js'
import { supabase } from '../supabase.js' // <--- ПРАВИЛЬНЫЙ ИМПОРТ ДЛЯ ВАШЕЙ СТРУКТУРЫ

const EMPTY = { title: '', topic: '', age_limit: '0', duration_min: '', price: '', is_active: true }
const NUMBERS = ['age_limit', 'duration_min', 'price']

function toBody(form) {
  const body = { ...form }
  for (const f of NUMBERS) body[f] = form[f] === '' ? '' : Number(form[f])
  return body
}

export default function ProgramsPage() {
  const [programs, setPrograms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState(EMPTY)
  const [editId, setEditId] = useState(null)
  const [draft, setDraft] = useState(EMPTY)
  const [user, setUser] = useState(null) // Состояние пользователя

  // Получаем текущую сессию при загрузке
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  async function load() {
    try {
      setPrograms(await api('/programs'))
      setError('')
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  function change(setter, state) {
    return (e) => {
      const { name, type, value, checked } = e.target
      setter({ ...state, [name]: type === 'checkbox' ? checked : value })
    }
  }

  async function handleAdd(e) {
    e.preventDefault()
    if (!form.title.trim() || !form.duration_min || !form.price) {
      setError('Заполните название, длительность и цену')
      return
    }
    try {
      await api('/programs', { method: 'POST', body: toBody(form) })
      setForm(EMPTY)
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  function startEdit(p) {
    setEditId(p.id)
    setDraft({ ...p, age_limit: String(p.age_limit), duration_min: String(p.duration_min), price: String(p.price) })
  }

  async function saveEdit() {
    try {
      await api(`/programs/${editId}`, { method: 'PUT', body: toBody(draft) })
      setEditId(null)
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  async function remove(p) {
    if (!confirm(`Удалить программу «${p.title}»?`)) return
    try {
      await api(`/programs/${p.id}`, { method: 'DELETE' })
      setPrograms(programs.filter((x) => x.id !== p.id))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="crud-page">
      <section>
        <h2>Программы купола</h2>
        
        {/* Форма добавления: видна только авторизованным */}
        {user ? (
          <form className="crud-form" onSubmit={handleAdd}>
            <input name="title" placeholder="Название" value={form.title} onChange={change(setForm, form)} />
            <input name="topic" placeholder="Тема" value={form.topic} onChange={change(setForm, form)} />
            <input name="age_limit" type="number" min="0" max="18" placeholder="Возраст+" value={form.age_limit} onChange={change(setForm, form)} />
            <input name="duration_min" type="number" min="10" placeholder="Минут" value={form.duration_min} onChange={change(setForm, form)} />
            <input name="price" type="number" min="0" placeholder="Цена, ₽" value={form.price} onChange={change(setForm, form)} />
            <label className="check">
              <input name="is_active" type="checkbox" checked={form.is_active} onChange={change(setForm, form)} /> в афише
            </label>
            <button className="btn" type="submit">Добавить</button>
          </form>
        ) : (
          <p className="muted" style={{ marginBottom: '20px', padding: '15px', background: '#1a1c29', borderRadius: '8px', textAlign: 'center', color: '#9ca3af' }}>
            Войдите в систему, чтобы добавлять и редактировать программы.
          </p>
        )}

        {error && <p className="status-error">{error}</p>}
        {loading ? (
          <p className="muted">Загрузка…</p>
        ) : (
          <table className="crud-table">
            <thead>
              <tr>
                <th>№</th><th>Название</th><th>Тема</th><th>Возраст</th><th>Мин</th><th>Цена</th><th>В афише</th>
                {/* Пустая ячейка для кнопок, если пользователь авторизован */}
                {user && <th></th>}
              </tr>
            </thead>
            <tbody>
              {programs.map((p) => editId === p.id ? (
                <tr key={p.id} className="editing">
                  <td>{p.id}</td>
                  <td><input name="title" value={draft.title} onChange={change(setDraft, draft)} /></td>
                  <td><input name="topic" value={draft.topic ?? ''} onChange={change(setDraft, draft)} /></td>
                  <td><input name="age_limit" type="number" value={draft.age_limit} onChange={change(setDraft, draft)} /></td>
                  <td><input name="duration_min" type="number" value={draft.duration_min} onChange={change(setDraft, draft)} /></td>
                  <td><input name="price" type="number" value={draft.price} onChange={change(setDraft, draft)} /></td>
                  <td><input name="is_active" type="checkbox" checked={draft.is_active} onChange={change(setDraft, draft)} /></td>
                  <td className="actions">
                    <button className="btn" onClick={saveEdit}>Сохранить</button>
                    <button className="btn btn-ghost" onClick={() => setEditId(null)}>Отмена</button>
                  </td>
                </tr>
              ) : (
                <tr key={p.id} className={p.is_active ? '' : 'inactive'}>
                  <td>{p.id}</td>
                  <td>{p.title}</td>
                  <td>{p.topic}</td>
                  <td>{p.age_limit}+</td>
                  <td>{p.duration_min}</td>
                  <td>{p.price} ₽</td>
                  <td>{p.is_active ? 'да' : 'нет'}</td>
                  
                  {/* Кнопки: видны только авторизованным */}
                  {user && (
                    <td className="actions">
                      <button className="btn btn-ghost" onClick={() => startEdit(p)}>Изменить</button>
                      <button className="btn btn-danger" onClick={() => remove(p)}>Удалить</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  )
}