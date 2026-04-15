import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

const levelColor = { EXPERT: '#6366f1', ADVANCED: '#22c55e', INTERMEDIATE: '#f59e0b', BEGINNER: '#6b7280' }

export default function SkillCard({ skill }) {
  const { ref, inView } = useScrollAnimation()
  return (
    <div ref={ref} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.85rem 0', borderBottom: '1px solid var(--border)' }}>
      <span style={{ minWidth: '120px', fontSize: '0.875rem', fontWeight: 500 }}>{skill.name}</span>
      <div style={{ flex: 1, height: '6px', background: 'var(--border)', borderRadius: '999px', overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: inView ? `${skill.proficiencyPercent}%` : 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
          style={{ height: '100%', borderRadius: '999px', background: levelColor[skill.level] || 'var(--accent)' }}
        />
      </div>
      <span style={{ minWidth: '38px', textAlign: 'right', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{skill.proficiencyPercent}%</span>
      <span style={{
        fontSize: '0.7rem', padding: '2px 8px', borderRadius: '999px', minWidth: '90px', textAlign: 'center',
        background: `${levelColor[skill.level]}22`, color: levelColor[skill.level],
      }}>{skill.level}</span>
    </div>
  )
}
