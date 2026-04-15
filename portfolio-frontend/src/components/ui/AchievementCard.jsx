import { motion }  from 'framer-motion'
import { FaTrophy, FaCode, FaCertificate, FaStar } from 'react-icons/fa'

const icons = { DSA: <FaCode />, COMPETITIVE_PROGRAMMING: <FaTrophy />, CERTIFICATION: <FaCertificate />, AWARD: <FaStar />, OPEN_SOURCE: <FaCode /> }

export default function AchievementCard({ achievement }) {
  return (
    <motion.div className="card" whileHover={{ y: -4 }} style={{ textAlign: 'center' }}>
      <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(99,102,241,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', color: 'var(--accent-light)', margin: '0 auto 1rem' }}>
        {icons[achievement.type] || <FaStar />}
      </div>
      <h3 style={{ fontWeight: 700, marginBottom: '0.5rem', fontSize: '1rem' }}>{achievement.title}</h3>
      {achievement.metricValue && (
        <div style={{ margin: '0.75rem 0' }}>
          <span style={{ fontSize: '2rem', fontWeight: 800, display: 'block' }} className="gradient-text">{achievement.metricValue.toLocaleString()}+</span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{achievement.metricLabel}</span>
        </div>
      )}
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '0.75rem' }}>{achievement.description}</p>
      {achievement.platform && <span className="tag">{achievement.platform}</span>}
      {achievement.profileUrl && (
        <div style={{ marginTop: '1rem' }}>
          <a href={achievement.profileUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.85rem', color: 'var(--accent-light)' }}>View Profile →</a>
        </div>
      )}
    </motion.div>
  )
}
