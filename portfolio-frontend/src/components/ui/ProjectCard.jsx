import { motion }   from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { analytics } from '../../hooks/useAnalytics'

const statusColor = { COMPLETED: '#22c55e', IN_PROGRESS: '#f59e0b', ARCHIVED: '#6b7280' }

export default function ProjectCard({ project }) {
  return (
    <motion.div className="card" whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
        <h3 style={{ fontWeight: 700, fontSize: '1.05rem', lineHeight: 1.3 }}>{project.title}</h3>
        <span style={{
          fontSize: '0.7rem', fontWeight: 600, padding: '3px 10px', borderRadius: '999px',
          whiteSpace: 'nowrap', marginLeft: '0.5rem',
          background: `${statusColor[project.status]}22`, color: statusColor[project.status],
          border: `1px solid ${statusColor[project.status]}44`,
        }}>{project.status?.replace('_',' ')}</span>
      </div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem', lineHeight: 1.6 }}>
        {project.summary || project.description?.slice(0,120)+'...'}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
        {project.techStack?.map(tech => <span key={tech} className="tag">{tech}</span>)}
      </div>
      {project.highlights?.length > 0 && (
        <ul style={{ marginBottom: '1.25rem', paddingLeft: '1rem' }}>
          {project.highlights.slice(0,3).map((h,i) => (
            <li key={i} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.3rem', lineHeight: 1.5 }}>{h}</li>
          ))}
        </ul>
      )}
      <div style={{ display: 'flex', gap: '1rem' }}>
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
            onClick={() => analytics.githubClick(project.title)}
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--accent-light)' }}>
            <FaGithub /> GitHub
          </a>
        )}
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--accent-light)' }}>
            <FaExternalLinkAlt /> Live
          </a>
        )}
      </div>
    </motion.div>
  )
}
