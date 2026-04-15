import { motion } from 'framer-motion'
export default function StatCard({ label, value, icon, color = 'var(--accent)' }) {
  return (
    <motion.div className="card" whileHover={{ y: -3 }} style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem', color }}>{icon}</div>
      <div style={{ fontSize: '2rem', fontWeight: 800, color }} className="gradient-text">{value}</div>
      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{label}</div>
    </motion.div>
  )
}
