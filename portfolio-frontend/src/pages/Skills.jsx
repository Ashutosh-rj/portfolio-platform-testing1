import { useQuery }     from '@tanstack/react-query'
import SkillCard        from '../components/ui/SkillCard'
import LoadingSpinner   from '../components/ui/LoadingSpinner'
import { portfolioApi } from '../api/portfolioApi'
import { useSEO }       from '../hooks/useSEO'

export default function Skills() {
  useSEO({ title: 'Skills | Ashutosh Raj', description: 'Java, Spring Boot, Hibernate, MySQL, REST APIs, JWT, Docker — backend engineering skills with proficiency ratings.', path: '/skills' })
  const { data: grouped, isLoading } = useQuery({ queryKey: ['skills-grouped'], queryFn: portfolioApi.getSkillsGrouped })

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem 1.5rem' }}>
        <div style={{ marginBottom: '3rem' }}>
          <h1 className="section-title">Skills</h1>
          <p className="section-subtitle">Proficiency built through real projects and 900+ algorithmic problems.</p>
        </div>
        {isLoading ? <LoadingSpinner /> : (
          Object.entries(grouped ?? {}).map(([category, skills]) => (
            <div key={category} className="card" style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '1rem', color: 'var(--accent-light)' }}>{category}</h2>
              {skills.map(skill => <SkillCard key={skill.id} skill={skill} />)}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
