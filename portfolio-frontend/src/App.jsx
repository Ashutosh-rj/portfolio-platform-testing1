import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar           from './components/layout/Navbar'
import Footer           from './components/layout/Footer'
import Home             from './pages/Home'
import Projects         from './pages/Projects'
import Skills           from './pages/Skills'
import Achievements     from './pages/Achievements'
import Contact          from './pages/Contact'
import AdminLogin       from './pages/admin/AdminLogin'
import AdminDashboard   from './pages/admin/AdminDashboard'
import { useAuth }      from './context/AuthContext'
import { usePageTracking } from './hooks/usePageTracking'

function ProtectedRoute({ children }) {
  const { admin, loading } = useAuth()
  if (loading) return null
  return admin ? children : <Navigate to="/admin/login" replace />
}

export default function App() {
  usePageTracking()
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/"               element={<Home />} />
          <Route path="/projects"       element={<Projects />} />
          <Route path="/skills"         element={<Skills />} />
          <Route path="/achievements"   element={<Achievements />} />
          <Route path="/contact"        element={<Contact />} />
          <Route path="/admin/login"    element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={
            <ProtectedRoute><AdminDashboard /></ProtectedRoute>
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
