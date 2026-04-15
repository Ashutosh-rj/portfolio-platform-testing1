// import { motion } from 'framer-motion'
// import { useScrollAnimation } from '../../hooks/useScrollAnimation'

// const journey = [
//   { year: '2021-2022', title: 'Mechanical Engineering', org: 'Govt. College of Engineering, Gaya', desc: 'Started with core engineering fundamentals. Developed analytical thinking and systematic problem-solving — skills that transfer directly to software architecture.', color: '#f59e0b' },
//   { year: '2022-2023', title: 'Civil Engineering', org: 'NIT Patna', desc: 'Transferred to a prestigious NIT. Exposure to large-scale system design and project management — building the mindset for complex backend systems.', color: '#22c55e' },
//   { year: '2023-2026', title: 'Electrical Engineering', org: 'NIT Patna', desc: 'Branch switch demonstrating adaptability. Circuits, signals, and control systems — strengthened logical reasoning and attention to precision.', color: '#3b82f6' },
//   { year: '2024-2025', title: 'Java Backend Development', org: 'Self-driven · 900+ DSA Problems', desc: 'Committed fully to software. Built Job Portal and Transportation Management System. Mastered Spring Boot, Hibernate, REST APIs, JWT authentication.', color: '#8b5cf6' },
//   { year: '2026', title: 'Java Software Engineer Intern', org: 'Mphasis', desc: 'Working on enterprise-grade backend systems. Contributing to real production codebases with Spring Boot, REST APIs, and database optimization.', color: '#6366f1' },
// ]

// function JourneyItem({ item, i }) {
//   const { ref, inView } = useScrollAnimation()
//   return (
//     <motion.div ref={ref} initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
//       transition={{ duration: 0.5, delay: i * 0.1 }}
//       style={{ display: 'flex', gap: '1.5rem', marginBottom: '2.5rem', paddingLeft: '0.5rem' }}>
//       <div style={{ width: '40px', height: '40px', borderRadius: '50%', flexShrink: 0, background: `${item.color}22`, border: `2px solid ${item.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700, color: item.color }}>
//         {item.year.slice(2)}
//       </div>
//       <div className="card" style={{ flex: 1 }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.4rem' }}>
//           <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>{item.title}</h3>
//           <span style={{ fontSize: '0.75rem', color: item.color, fontWeight: 600 }}>{item.year}</span>
//         </div>
//         <p style={{ fontSize: '0.8rem', color: 'var(--accent-light)', marginBottom: '0.5rem', fontWeight: 500 }}>{item.org}</p>
//         <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
//       </div>
//     </motion.div>
//   )
// }

// export default function JourneySection() {
//   return (
//     <section style={{ padding: '80px 1.5rem' }}>
//       <div style={{ maxWidth: '800px', margin: '0 auto' }}>
//         <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
//           <h2 className="section-title">The Journey</h2>
//           <p className="section-subtitle">Mechanical → Civil → Electrical → Software. Every switch was deliberate.</p>
//         </div>
//         <div style={{ position: 'relative' }}>
//           <div style={{ position: 'absolute', left: '28px', top: 0, bottom: 0, width: '2px', background: 'linear-gradient(to bottom, var(--accent), transparent)' }} />

//           {journey.map((item, i) => <JourneyItem key={i} item={item} i={i} />)}
//         </div>
//       </div>
//     </section>
//   )
// }



import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

const journey = [
  { year: '2021-2022', title: 'Mechanical Engineering', org: 'Govt. College of Engineering, Gaya', desc: 'Started with core engineering fundamentals. Developed analytical thinking and systematic problem-solving — skills that transfer directly to software architecture.', color: '#f59e0b' },
  { year: '2022-2023', title: 'Civil Engineering', org: 'NIT Patna', desc: 'Transferred to a prestigious NIT. Exposure to large-scale system design and project management — building the mindset for complex backend systems.', color: '#22c55e' },
  { year: '2023-2026', title: 'Electrical Engineering', org: 'NIT Patna', desc: 'Branch switch demonstrating adaptability. Circuits, signals, and control systems — strengthened logical reasoning and attention to precision.', color: '#3b82f6' },
  { year: '2024-2025', title: 'Java Backend Development', org: 'Self-driven · 900+ DSA Problems', desc: 'Committed fully to software. Built Job Portal and Transportation Management System. Mastered Spring Boot, Hibernate, REST APIs, JWT authentication.', color: '#8b5cf6' },
  { year: '2026', title: 'Java Software Engineer Intern', org: 'Mphasis', desc: 'Working on enterprise-grade backend systems. Contributing to real production codebases with Spring Boot, REST APIs, and database optimization.', color: '#6366f1' },
]

function JourneyItem({ item, i }) {
  const { ref, inView } = useScrollAnimation()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: i * 0.1 }}
      style={{
        display: 'flex',
        gap: '1.5rem',
        marginBottom: '2.5rem',
        paddingLeft: '0.5rem',
      }}
    >
      {/* Circle dot — sits ON the line via z-index */}
      <div
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          flexShrink: 0,
          background: `${item.color}22`,
          border: `2px solid ${item.color}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.7rem',
          fontWeight: 700,
          color: item.color,
          position: 'relative', // FIX: allows z-index to work
          zIndex: 1,            // FIX: circles render above the line
        }}
      >
        {item.year.slice(2)}
      </div>

      {/* Card */}
      <div className="card" style={{ flex: 1 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '0.4rem',
          }}
        >
          <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>{item.title}</h3>
          <span style={{ fontSize: '0.75rem', color: item.color, fontWeight: 600 }}>
            {item.year}
          </span>
        </div>
        <p
          style={{
            fontSize: '0.8rem',
            color: 'var(--accent-light)',
            marginBottom: '0.5rem',
            fontWeight: 500,
          }}
        >
          {item.org}
        </p>
        <p
          style={{
            fontSize: '0.875rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.6,
          }}
        >
          {item.desc}
        </p>
      </div>
    </motion.div>
  )
}

export default function JourneySection() {
  return (
    <section style={{ padding: '80px 1.5rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="section-title">The Journey</h2>
          <p className="section-subtitle">
            Mechanical → Civil → Electrical → Software. Every switch was deliberate.
          </p>
        </div>

        <div style={{ position: 'relative' }}>
          {/* FIX: left changed from 20px → 28px (8px paddingLeft + 20px = circle center) */}
          <div
            style={{
              position: 'absolute',
              left: '28px',
              top: 0,
              bottom: 0,
              width: '2px',
              background: 'linear-gradient(to bottom, var(--accent), transparent)',
            }}
          />
          {journey.map((item, i) => (
            <JourneyItem key={i} item={item} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}