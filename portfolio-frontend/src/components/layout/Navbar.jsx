import { useState, useEffect } from 'react'
import { NavLink, Link }       from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenu, HiX }         from 'react-icons/hi'
import { useTheme }             from '../../context/ThemeContext'
import { useAuth }              from '../../context/AuthContext'
import { analytics }            from '../../hooks/useAnalytics'

const links = [
  { to: '/',             label: 'Home'         },
  { to: '/projects',     label: 'Projects'     },
  { to: '/skills',       label: 'Skills'       },
  { to: '/achievements', label: 'Achievements' },
  { to: '/contact',      label: 'Contact'      },
]

function ThemeToggle({ isDark, toggle }) {
  return (
    <button onClick={() => { toggle(); analytics.themeToggle(isDark ? 'light' : 'dark') }}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      style={{
        position: 'relative', width: '44px', height: '24px', borderRadius: '12px',
        border: '1px solid var(--border)', background: isDark ? 'var(--accent-dim)' : 'var(--bg-hover)',
        cursor: 'pointer', padding: '2px', transition: 'background 0.25s',
      }}>
      <span style={{ position: 'absolute', left: '5px', top: '50%', transform: 'translateY(-50%)', fontSize: '10px', opacity: isDark ? 1 : 0, transition: 'opacity 0.2s' }}>🌙</span>
      <span style={{ position: 'absolute', right: '5px', top: '50%', transform: 'translateY(-50%)', fontSize: '10px', opacity: isDark ? 0 : 1, transition: 'opacity 0.2s' }}>☀️</span>
      <span style={{
        position: 'absolute', top: '2px', left: isDark ? 'calc(100% - 22px)' : '2px',
        width: '18px', height: '18px', borderRadius: '50%',
        background: isDark ? 'var(--accent-light)' : '#f59e0b',
        transition: 'left 0.25s cubic-bezier(0.4,0,0.2,1)',
        boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
      }} />
    </button>
  )
}

export default function Navbar() {
  const { isDark, toggle }  = useTheme()
  const { admin, logout }   = useAuth()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      padding: '0 1.5rem', height: '64px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: scrolled ? 'rgba(15,15,15,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      <Link to="/" style={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.5px', textDecoration: 'none' }}>
        <span className="gradient-text">AR</span>
        <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>{' '}/ backend engineer</span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="hidden md:flex">
        {links.map(l => (
          <NavLink key={l.to} to={l.to} end={l.to === '/'}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {l.label}
          </NavLink>
        ))}
        {admin && <NavLink to="/admin/dashboard" className="nav-link">Dashboard</NavLink>}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <ThemeToggle isDark={isDark} toggle={toggle} />
        {admin && (
          <button onClick={logout} style={{
            background: 'none', border: '1px solid var(--border)', borderRadius: '8px',
            padding: '6px 14px', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '0.8rem',
          }}>Logout</button>
        )}
        <button onClick={() => setOpen(p => !p)} className="md:hidden"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)', fontSize: '1.5rem', display: 'flex' }}>
          {open ? <HiX /> : <HiMenu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            style={{
              position: 'absolute', top: '64px', left: 0, right: 0,
              background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)',
              padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem',
            }}>
            {links.map(l => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setOpen(false)}>{l.label}</NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
