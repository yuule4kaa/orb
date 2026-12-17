import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api.js'

export default function PricesPage({ user }) {
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ name: '', price: '' })
  const [editId, setEditId] = useState(null)
  const [draft, setDraft] = useState({ name: '', price: '' })
  const [error, setError] = useState('')

  async function load() {
    try {
      setItems(await api('/products'))
      setError('')
    } catch (e) {
      setError(e.message)
    }
  }

  useEffect(() => { load() }, [])

  async function handleAdd(e) {
    e.preventDefault()
    if (!form.name.trim() || form.price === '') return setError('Укажите название и цену')
    try {
      await api('/products', { method: 'POST', body: { name: form.name, price: Number(form.price) } })
      setForm({ name: '', price: '' })
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  async function saveEdit() {
    try {
      await api(`/products/${editId}`, { method: 'PUT', body: { name: draft.name, price: Number(draft.price) } })
      setEditId(null)
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  async function remove(item) {
    try {
      await api(`/products/${item.id}`, { method: 'DELETE' })
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="crud-page">
      <section>
        <h2>Цены</h2>
        {user ? (
          <form className="crud-form" onSubmit={handleAdd}>
            <input name="title" placeholder="Услуга" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input type="number" min="0" placeholder="Цена, ₽" value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <button className="btn" type="submit">Добавить</button>
          </form>
        ) : (
          <p className="muted"><Link to="/login">Войдите</Link>, чтобы добавлять услуги.</p>
        )}
        {error && <p className="status-error">{error}</p>}

        <table className="crud-table">
          <thead><tr><th>Услуга</th><th>Цена</th><th>Автор</th><th></th></tr></thead>
          <tbody>
            {items.map((it) => {
              const mine = user && it.user_id === user.id
              return editId === it.id ? (
                <tr key={it.id} className="editing">
                  <td><input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></td>
                  <td><input type="number" value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} /></td>
                  <td>я</td>
                  <td className="actions">
                    <button className="btn" onClick={saveEdit}>Сохранить</button>
                    <button className="btn btn-ghost" onClick={() => setEditId(null)}>Отмена</button>
                  </td>
                </tr>
              ) : (
                <tr key={it.id}>
                  <td>{it.name}</td>
                  <td>{Number(it.price)} ₽</td>
                  <td>{mine ? 'я' : it.user_id ? 'другой пользователь' : 'планетарий'}</td>
                  <td className="actions">
                    {user && mine && (
                      <button className="btn btn-ghost" onClick={() => { setEditId(it.id); setDraft({ name: it.name, price: String(it.price) }) }}>
                        Изменить
                      </button>
                    )}
                    {user && <button className="btn btn-danger" onClick={() => remove(it)}>Удалить</button>}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </section>
    </main>
  )
}
