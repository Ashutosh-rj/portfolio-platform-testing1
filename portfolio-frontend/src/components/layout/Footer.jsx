import { Link } from 'react-router-dom'
import { FaGithub, FaLinkedin, FaCode } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: '2.5rem 1.5rem', background: 'var(--bg-secondary)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <p style={{ fontWeight: 700, marginBottom: '0.25rem' }}>Ashutosh Raj</p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Java Backend Engineer · Mphasis Intern · NIT Patna</p>
        </div>
        <div style={{ display: 'flex', gap: '1.25rem' }}>
          {[
            { href: 'https://github.com/Ashutosh-rj',     icon: <FaGithub /> },
            { href: 'https://www.linkedin.com/in/rajashutosh', icon: <FaLinkedin /> },
            { href: 'https://leetcode.com/u/Ash_rj',   icon: <FaCode /> },
          ].map(({ href, icon }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer"
              style={{ color: 'var(--text-secondary)', fontSize: '1.3rem', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-light)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
              {icon}
            </a>
          ))}
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
          Built with Spring Boot + React 18 · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
