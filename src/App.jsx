import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Modal from './components/Modal.jsx'
import HomePage from './pages/HomePage.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import ProductPage, { ProductDetails, ProductReviews } from './pages/ProductPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ProgramsPage from './pages/ProgramsPage.jsx'
import BookingsPage from './pages/BookingsPage.jsx'
import PricesPage from './pages/PricesPage.jsx'
import AuthPage from './pages/AuthPage.jsx'
import { supabase } from './supabase.js'

export default function App() {
  const [favorites, setFavorites] = useState([])
  const [modalShow, setModalShow] = useState(null)
  const [user, setUser] = useState(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null))
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  function toggleFavorite(title) {
    setFavorites(favorites.includes(title)
      ? favorites.filter((t) => t !== title)
      : [...favorites, title])
  }

  return (
    <>
      <Header user={user} />
      <Routes>
        <Route
          path="/"
          element={<HomePage favorites={favorites} onToggle={toggleFavorite} onOpenModal={setModalShow} />}
        />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/product/:id" element={<ProductPage />}>
          <Route index element={<ProductDetails />} />
          <Route path="reviews" element={<ProductReviews />} />
        </Route>
        <Route path="/about" element={<AboutPage />} />
        <Route path="/programs" element={<ProgramsPage />} />
        <Route path="/prices" element={<PricesPage user={user} />} />
        <Route path="/bookings" element={<BookingsPage user={user} />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
      {modalShow && <Modal show={modalShow} onClose={() => setModalShow(null)} />}
    </>
  )
}
