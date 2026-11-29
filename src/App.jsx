import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Features from './pages/Features'
import About from './pages/About'
import Contact from './pages/Contact'
import Explore from './pages/Explore'
import TeacherProfile from './pages/TeacherProfile'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Certificates from './pages/Certificates'
import Admin from './pages/Admin'
import NotFound from './pages/NotFound'
import { useApp } from './context/AppContext'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Protected({ children, admin }) {
  const { state } = useApp()
  if (!state.user) return <Navigate to="/login" replace />
  if (admin && !state.user.isAdmin) return <Navigate to="/dashboard" replace />
  return children
}

export default function App() {
  const { pathname } = useLocation()
  // Dashboards in real apps have no marketing footer; it only takes space there.
  const showFooter = !pathname.startsWith('/dashboard')
  return (
    <div className="app">
      <ScrollToTop />
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/teacher/:id" element={<TeacherProfile />} />
          <Route path="/login" element={<Auth mode="login" />} />
          <Route path="/register" element={<Auth mode="register" />} />
          <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
          <Route path="/certificates" element={<Protected><Certificates /></Protected>} />
          <Route path="/admin" element={<Protected admin><Admin /></Protected>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {showFooter && <Footer />}
    </div>
  )
}
