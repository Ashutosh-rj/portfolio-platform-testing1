import { motion } from 'framer-motion'
import { Link }   from 'react-router-dom'
import { FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa'
import { analytics } from '../../hooks/useAnalytics'

export default function HeroSection() {
  return (
    <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 1.5rem 0', textAlign: 'center' }}>
      <div style={{ maxWidth: '720px' }}>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ marginBottom: '1.5rem' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', padding: '6px 16px', borderRadius: '999px', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', color: '#22c55e' }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#22c55e', animation: 'pulse-dot 2s infinite' }} />
            Open to opportunities · Currently at Mphasis
          </span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          style={{ fontSize: 'clamp(2.5rem,6vw,4rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '1rem' }}>
          Ashutosh Raj
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          style={{ fontSize: 'clamp(1.1rem,3vw,1.4rem)', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
          Java Backend Engineer · <span className="gradient-text" style={{ fontWeight: 600 }}>Spring Boot & Microservices</span>
        </motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          style={{ fontSize: '1rem', color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
          Mechanical → Civil → Electrical → Software Engineering. A non-linear journey that built an engineer who solves problems from first principles.{' '}
          <strong style={{ color: 'var(--text-primary)' }}>900+ DSA problems</strong> solved. Building production-grade systems at Mphasis.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/projects" className="btn-primary">View Projects</Link>
          <Link to="/contact" className="btn-ghost">Get In Touch</Link>
          <a href="https://drive.google.com/file/d/1I9cNLpnHsv17qY85fIUig2lgc44vlx9S/view?usp=drivesdk" download onClick={() => analytics.resumeDownload()}
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '12px 24px', borderRadius: '8px', fontWeight: 600, border: '1px solid var(--border)', color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>
            <FaDownload style={{ fontSize: '0.8rem' }} /> Resume
          </a>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}
          style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '2.5rem' }}>
          {[
            { href: 'https://github.com/Ashutosh-rj',     icon: <FaGithub /> },
            { href: 'https://leetcode.com/u/Ash_rj', icon: <FaLinkedin /> },
          ].map(({ href, icon }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer"
              style={{ fontSize: '1.4rem', color: 'var(--text-secondary)', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-light)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
              {icon}
            </a>
          ))}
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} style={{ marginTop: '4rem' }}>
          <div style={{ width: '1px', height: '60px', background: 'linear-gradient(to bottom, var(--accent), transparent)', margin: '0 auto' }} />
        </motion.div>
      </div>
    </section>
  )
}
