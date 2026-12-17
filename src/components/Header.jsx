import { Link, NavLink, useNavigate } from 'react-router-dom'
import { NAV } from '../data.js'
import { supabase } from '../supabase.js'

export default function Header({ user }) {
  const navigate = useNavigate()

  async function logout() {
    await supabase.auth.signOut()
    navigate('/')
  }

  return (
    <header className="site-header">
      <Link to="/" className="logo">Планетарий «Орбита»</Link>
      <nav className="nav">
        {NAV.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.to === '/'}>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="user-box">
        {user ? (
          <>
            <span className="user-email" title={user.email}>{user.email}</span>
            <button className="btn btn-ghost" onClick={logout}>Выйти</button>
          </>
        ) : (
          <Link to="/login" className="btn btn-ghost">Войти</Link>
        )}
      </div>
    </header>
  )
}
