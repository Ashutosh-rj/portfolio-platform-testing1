import { useState }     from 'react'
import { useQuery }     from '@tanstack/react-query'
import { motion }       from 'framer-motion'
import ProjectCard      from '../components/ui/ProjectCard'
import LoadingSpinner   from '../components/ui/LoadingSpinner'
import { portfolioApi } from '../api/portfolioApi'
import { useSEO }       from '../hooks/useSEO'

const STATUSES = ['ALL','COMPLETED','IN_PROGRESS','ARCHIVED']

export default function Projects() {
  useSEO({ title: 'Projects | Ashutosh Raj', description: 'Job Portal System and Transportation Management System — production-grade Java Spring Boot backend projects.', path: '/projects' })
  const [filter,  setFilter]  = useState('ALL')
  const [keyword, setKeyword] = useState('')
  const [search,  setSearch]  = useState('')

  const { data, isLoading ,error} = useQuery({
    queryKey: ['projects', search],
    queryFn:  () => search ? portfolioApi.searchProjects(search) : portfolioApi.getProjects(0, 20)
  })

  const projects = data?.content ?? data ?? []
  // const projects = data?.content || []
  console.log("API DATA:", data)
  const filtered = filter === 'ALL' ? projects : projects.filter(p => p.status === filter)

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '3rem 1.5rem' }}>
        <div style={{ marginBottom: '3rem' }}>
          <h1 className="section-title">Projects</h1>
          <p className="section-subtitle">Backend systems designed for scale.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          <form onSubmit={e => { e.preventDefault(); setSearch(keyword) }} style={{ display: 'flex', gap: '0.5rem', flex: 1 }}>
            <input className="input-field" value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="Search by title or tech stack..." style={{ flex: 1 }} />
            <button type="submit" className="btn-primary" style={{ whiteSpace: 'nowrap' }}>Search</button>
            {search && <button type="button" onClick={() => { setSearch(''); setKeyword('') }} style={{ background: 'none', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px 14px', color: 'var(--text-secondary)', cursor: 'pointer' }}>Clear</button>}
          </form>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {STATUSES.map(s => (
              <button key={s} onClick={() => setFilter(s)} style={{
                padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600,
                background: filter === s ? 'var(--accent)' : 'none',
                color:      filter === s ? '#fff' : 'var(--text-secondary)',
                border:     `1px solid ${filter === s ? 'var(--accent)' : 'var(--border)'}`,
                transition: 'all 0.2s',
              }}>{s.replace('_',' ')}</button>
            ))}
          </div>
        </div>
        {error && <p style={{color:'red',textAlign:'center'}}>Error: {error.message}</p>}
        {isLoading ? <LoadingSpinner /> : (
          <motion.div layout style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: '1.5rem' }}>
            {filtered.map(p => (
              <motion.div key={p.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <ProjectCard project={p} />
              </motion.div>
            ))}
            {filtered.length === 0 && <p style={{ color: 'var(--text-secondary)', gridColumn: '1/-1', textAlign: 'center', padding: '3rem' }}>No projects found.</p>}
          </motion.div>
        )}
      </div>
    </div>
  )
}
