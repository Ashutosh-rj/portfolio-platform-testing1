import { useQuery }     from '@tanstack/react-query'
import { Link }         from 'react-router-dom'
import HeroSection      from '../components/sections/HeroSection'
import JourneySection   from '../components/sections/JourneySection'
import ProjectCard      from '../components/ui/ProjectCard'
import AchievementCard  from '../components/ui/AchievementCard'
import LoadingSpinner   from '../components/ui/LoadingSpinner'
import { portfolioApi } from '../api/portfolioApi'
import { useSEO }       from '../hooks/useSEO'

export default function Home() {
  useSEO({ title: 'Ashutosh Raj — Java Backend Engineer', description: 'Java Backend Engineer specializing in Spring Boot, Microservices, and REST APIs. Currently at Mphasis. 900+ DSA problems solved.', path: '/' })

  const { data: projects,     isLoading: pLoading } = useQuery({ queryKey: ['featured-projects'],     queryFn: portfolioApi.getFeaturedProjects })
  const { data: achievements, isLoading: aLoading } = useQuery({ queryKey: ['featured-achievements'], queryFn: portfolioApi.getFeaturedAchievements })

  return (
    <>
      <HeroSection />
      <JourneySection />
      <section style={{ padding: '80px 1.5rem', background: 'var(--bg-secondary)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">Real systems built end-to-end — not tutorials.</p>
          </div>
          {pLoading ? <LoadingSpinner /> : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: '1.5rem' }}>
              {projects?.map(p => <ProjectCard key={p.id} project={p} />)}
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/projects" className="btn-primary">All Projects →</Link>
          </div>
        </div>
      </section>
      <section style={{ padding: '80px 1.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="section-title">Achievements</h2>
            <p className="section-subtitle">Numbers that reflect consistency.</p>
          </div>
          {aLoading ? <LoadingSpinner /> : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '1.5rem' }}>
              {achievements?.map(a => <AchievementCard key={a.id} achievement={a} />)}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
