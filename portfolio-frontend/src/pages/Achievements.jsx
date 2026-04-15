import { useQuery }      from '@tanstack/react-query'
import AchievementCard   from '../components/ui/AchievementCard'
import LoadingSpinner    from '../components/ui/LoadingSpinner'
import { portfolioApi }  from '../api/portfolioApi'
import { useSEO }        from '../hooks/useSEO'

export default function Achievements() {
  useSEO({ title: 'Achievements | Ashutosh Raj', description: '900+ DSA problems solved across LeetCode, CodeChef, and HackerRank.', path: '/achievements' })
  const { data: achievements, isLoading } = useQuery({ queryKey: ['achievements'], queryFn: portfolioApi.getAchievements })

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '3rem 1.5rem' }}>
        <div style={{ marginBottom: '3rem' }}>
          <h1 className="section-title">Achievements</h1>
          <p className="section-subtitle">Consistency over time. Every problem solved sharpened the thinking.</p>
        </div>
        <div style={{ padding: '2rem', borderRadius: '16px', marginBottom: '3rem', background: 'linear-gradient(135deg,rgba(99,102,241,0.15),rgba(129,140,248,0.08))', border: '1px solid rgba(99,102,241,0.3)', textAlign: 'center' }}>
          <div style={{ fontSize: '3.5rem', fontWeight: 800 }} className="gradient-text">900+</div>
          <div style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>DSA Problems Solved</div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '500px', margin: '0 auto' }}>
            Solved across LeetCode, CodeChef, and HackerRank — covering arrays, graphs, dynamic programming, trees, and system design problems.
          </p>
        </div>
        {isLoading ? <LoadingSpinner /> : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: '1.5rem' }}>
            {achievements?.map(a => <AchievementCard key={a.id} achievement={a} />)}
          </div>
        )}
      </div>
    </div>
  )
}
