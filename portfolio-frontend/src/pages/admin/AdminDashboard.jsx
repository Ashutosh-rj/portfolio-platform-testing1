// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
// import { motion }      from 'framer-motion'
// import toast           from 'react-hot-toast'
// import { useState }    from 'react'
// import StatCard        from '../../components/ui/StatCard'
// import LoadingSpinner  from '../../components/ui/LoadingSpinner'
// import { contactApi }  from '../../api/contactApi'
// import { FaEnvelope, FaProjectDiagram, FaCode, FaBriefcase } from 'react-icons/fa'

// export default function AdminDashboard() {
//   const queryClient         = useQueryClient()
//   const [selected, setSelected] = useState(null)
//   const [reply, setReply]       = useState('')

//   const { data: summary, isLoading } = useQuery({
//     queryKey: ['dashboard-summary'],
//     queryFn:  contactApi.getDashboard,
//     refetchInterval: 60_000,
//   })

//   const { data: messages, isLoading: mLoading } = useQuery({
//     queryKey: ['messages'],
//     queryFn:  () => contactApi.getMessages(0, 20),
//   })

//   const markRead = useMutation({
//     mutationFn: id => contactApi.markRead(id),
//     onSuccess:  () => queryClient.invalidateQueries({ queryKey: ['messages'] }),
//   })

//   const sendReply = useMutation({
//     mutationFn: ({ id, content }) => contactApi.reply(id, content),
//     onSuccess:  () => { toast.success('Reply saved'); setReply(''); queryClient.invalidateQueries({ queryKey: ['messages'] }); },
//   })

//   const markSpam = useMutation({
//     mutationFn: id => contactApi.markSpam(id),
//     onSuccess:  () => { toast.success('Marked as spam'); setSelected(null); queryClient.invalidateQueries({ queryKey: ['messages'] }); },
//   })

//   if (isLoading) return <LoadingSpinner />
//   const msgs = messages?.content ?? []

//   return (
//     <div style={{ paddingTop: '80px', minHeight: '100vh' }}>
//       <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 1.5rem' }}>
//         <div style={{ marginBottom: '2.5rem' }}>
//           <h1 style={{ fontWeight: 700, fontSize: '1.6rem' }}>Dashboard</h1>
//           {summary?.portfolioServiceStatus === 'DEGRADED' && (
//             <p style={{ color: '#f59e0b', fontSize: '0.875rem', marginTop: '0.25rem' }}>⚠ Portfolio service degraded — showing cached data</p>
//           )}
//         </div>

//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: '1.25rem', marginBottom: '3rem' }}>
//           <StatCard label="Unread Messages" icon={<FaEnvelope />}    value={summary?.unreadMessages ?? 0} />
//           <StatCard label="Total Projects"  icon={<FaProjectDiagram />} value={summary?.totalProjects ?? 0} />
//           <StatCard label="Skills Listed"   icon={<FaCode />}        value={summary?.totalSkills ?? 0} />
//           <StatCard label="Experience"      icon={<FaBriefcase />}   value={`${summary?.totalExperiences ?? 0} role${summary?.totalExperiences !== 1 ? 's' : ''}`} />
//         </div>

//         <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 1fr' : '1fr', gap: '1.5rem' }}>
//           <div>
//             <h2 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '1rem' }}>Inbox</h2>
//             {mLoading ? <LoadingSpinner /> : (
//               <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
//                 {msgs.map(msg => (
//                   <motion.div key={msg.id} className="card" whileHover={{ x: 2 }}
//                     onClick={() => { setSelected(msg); if (msg.status === 'UNREAD') markRead.mutate(msg.id) }}
//                     style={{ cursor: 'pointer', borderColor: selected?.id === msg.id ? 'var(--accent)' : 'var(--border)', borderLeft: msg.status === 'UNREAD' ? '3px solid var(--accent)' : undefined }}>
//                     <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
//                       <div>
//                         <p style={{ fontWeight: msg.status === 'UNREAD' ? 700 : 500, fontSize: '0.9rem', marginBottom: '0.2rem' }}>{msg.senderName}</p>
//                         <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{msg.email}</p>
//                       </div>
//                       <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.4rem' }}>
//                         <span style={{ fontSize: '0.7rem', padding: '2px 8px', borderRadius: '999px', background: msg.status === 'UNREAD' ? 'rgba(99,102,241,0.2)' : 'var(--bg-secondary)', color: msg.status === 'UNREAD' ? 'var(--accent-light)' : 'var(--text-secondary)' }}>{msg.status}</span>
//                         <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{new Date(msg.createdAt).toLocaleDateString()}</span>
//                       </div>
//                     </div>
//                     {msg.subject && <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>{msg.subject}</p>}
//                   </motion.div>
//                 ))}
//                 {msgs.length === 0 && <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem' }}>No messages yet.</p>}
//               </div>
//             )}
//           </div>

//           {selected && (
//             <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="card" style={{ alignSelf: 'flex-start', position: 'sticky', top: '80px' }}>
//               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
//                 <div>
//                   <h3 style={{ fontWeight: 700, marginBottom: '0.2rem' }}>{selected.senderName}</h3>
//                   <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{selected.email}</p>
//                 </div>
//                 <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '1.2rem' }}>✕</button>
//               </div>
//               {selected.subject && <p style={{ fontWeight: 600, marginBottom: '0.75rem', fontSize: '0.9rem' }}>{selected.subject}</p>}
//               <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.5rem', padding: '1rem', background: 'var(--bg-secondary)', borderRadius: '8px' }}>{selected.message}</p>
//               <div style={{ marginBottom: '1rem' }}>
//                 <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Save reply note</label>
//                 <textarea className="input-field" rows={3} value={reply} onChange={e => setReply(e.target.value)} placeholder="Write your reply..." style={{ resize: 'vertical' }} />
//               </div>
//               <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
//                 <button className="btn-primary" style={{ fontSize: '0.85rem', padding: '8px 16px' }} disabled={!reply.trim()}
//                   onClick={() => sendReply.mutate({ id: selected.id, content: reply })}>Save Reply</button>
//                 <button onClick={() => markSpam.mutate(selected.id)}
//                   style={{ padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem', background: 'none', border: '1px solid #ef444444', color: '#ef4444' }}>Mark Spam</button>
//               </div>
//             </motion.div>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }





import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import toast           from 'react-hot-toast'
import { useState }    from 'react'
import StatCard        from '../../components/ui/StatCard'
import LoadingSpinner  from '../../components/ui/LoadingSpinner'
import { contactApi }  from '../../api/contactApi'
import { portfolioApi } from '../../api/portfolioApi'
import { FaEnvelope, FaProjectDiagram, FaCode, FaBriefcase, FaPlus, FaEdit, FaTrash, FaTimes, FaCheck } from 'react-icons/fa'

// ─── Shared styles ────────────────────────────────────────────────────────────
const inputStyle = {
  width: '100%', padding: '8px 12px', borderRadius: '8px',
  border: '1px solid var(--border)', background: 'var(--bg-secondary)',
  color: 'var(--text-primary)', fontSize: '0.875rem', outline: 'none',
  boxSizing: 'border-box',
}
const labelStyle = { fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px', fontWeight: 500 }
const fieldWrap  = { marginBottom: '0.75rem' }

// ─── PROJECT FORM ──────────────────────────────────────────────────────────────
const emptyProject = {
  title: '', description: '', summary: '', status: 'COMPLETED',
  techStack: '', githubUrl: '', liveUrl: '', highlights: '',
  startDate: '', endDate: '', featured: false, displayOrder: 0,
}

function ProjectForm({ initial = emptyProject, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(initial)
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
      <div style={{ ...fieldWrap, gridColumn: '1 / -1' }}>
        <label style={labelStyle}>Title *</label>
        <input style={inputStyle} value={form.title} onChange={e => set('title', e.target.value)} placeholder="Project name" />
      </div>
      <div style={{ ...fieldWrap, gridColumn: '1 / -1' }}>
        <label style={labelStyle}>Description *</label>
        <textarea style={{ ...inputStyle, resize: 'vertical' }} rows={3} value={form.description} onChange={e => set('description', e.target.value)} placeholder="Full description" />
      </div>
      <div style={{ ...fieldWrap, gridColumn: '1 / -1' }}>
        <label style={labelStyle}>Summary (short)</label>
        <input style={inputStyle} value={form.summary} onChange={e => set('summary', e.target.value)} placeholder="One-liner for cards" />
      </div>
      <div style={fieldWrap}>
        <label style={labelStyle}>Status *</label>
        <select style={inputStyle} value={form.status} onChange={e => set('status', e.target.value)}>
          <option value="COMPLETED">Completed</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="ARCHIVED">Archived</option>
        </select>
      </div>
      <div style={fieldWrap}>
        <label style={labelStyle}>Display Order</label>
        <input style={inputStyle} type="number" value={form.displayOrder} onChange={e => set('displayOrder', Number(e.target.value))} />
      </div>
      <div style={{ ...fieldWrap, gridColumn: '1 / -1' }}>
        <label style={labelStyle}>Tech Stack (comma-separated)</label>
        <input style={inputStyle} value={form.techStack} onChange={e => set('techStack', e.target.value)} placeholder="React, Spring Boot, PostgreSQL" />
      </div>
      <div style={fieldWrap}>
        <label style={labelStyle}>GitHub URL</label>
        <input style={inputStyle} value={form.githubUrl} onChange={e => set('githubUrl', e.target.value)} placeholder="https://github.com/..." />
      </div>
      <div style={fieldWrap}>
        <label style={labelStyle}>Live URL</label>
        <input style={inputStyle} value={form.liveUrl} onChange={e => set('liveUrl', e.target.value)} placeholder="https://..." />
      </div>
      <div style={fieldWrap}>
        <label style={labelStyle}>Start Date</label>
        <input style={inputStyle} type="date" value={form.startDate} onChange={e => set('startDate', e.target.value)} />
      </div>
      <div style={fieldWrap}>
        <label style={labelStyle}>End Date</label>
        <input style={inputStyle} type="date" value={form.endDate} onChange={e => set('endDate', e.target.value)} />
      </div>
      <div style={{ ...fieldWrap, gridColumn: '1 / -1' }}>
        <label style={labelStyle}>Highlights (bullet points, one per line)</label>
        <textarea style={{ ...inputStyle, resize: 'vertical' }} rows={3} value={form.highlights} onChange={e => set('highlights', e.target.value)} placeholder="• Reduced load time by 40%&#10;• Served 10k+ users" />
      </div>
      <div style={{ ...fieldWrap, gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <input type="checkbox" id="featured" checked={form.featured} onChange={e => set('featured', e.target.checked)} style={{ width: '16px', height: '16px', cursor: 'pointer' }} />
        <label htmlFor="featured" style={{ ...labelStyle, marginBottom: 0, cursor: 'pointer' }}>Featured project (shown on homepage)</label>
      </div>
      <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
        <button className="btn-primary" style={{ fontSize: '0.85rem', padding: '8px 20px' }} disabled={loading || !form.title.trim() || !form.description.trim()}
          onClick={() => onSubmit(form)}>
          {loading ? 'Saving…' : <><FaCheck style={{ marginRight: '6px' }} />Save Project</>}
        </button>
        <button onClick={onCancel} style={{ padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem', background: 'none', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
          Cancel
        </button>
      </div>
    </div>
  )
}

// ─── SKILL FORM ────────────────────────────────────────────────────────────────
const emptySkill = { name: '', category: '', level: 'INTERMEDIATE', proficiencyPercent: 70, iconUrl: '', displayOrder: 0 }

function SkillForm({ initial = emptySkill, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(initial)
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
      <div style={fieldWrap}>
        <label style={labelStyle}>Skill Name *</label>
        <input style={inputStyle} value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Spring Boot" />
      </div>
      <div style={fieldWrap}>
        <label style={labelStyle}>Category *</label>
        <input style={inputStyle} value={form.category} onChange={e => set('category', e.target.value)} placeholder="e.g. Backend, Frontend, DevOps" />
      </div>
      <div style={fieldWrap}>
        <label style={labelStyle}>Level *</label>
        <select style={inputStyle} value={form.level} onChange={e => set('level', e.target.value)}>
          <option value="BEGINNER">Beginner</option>
          <option value="INTERMEDIATE">Intermediate</option>
          <option value="ADVANCED">Advanced</option>
          <option value="EXPERT">Expert</option>
        </select>
      </div>
      <div style={fieldWrap}>
        <label style={labelStyle}>Proficiency % ({form.proficiencyPercent}%)</label>
        <input style={inputStyle} type="range" min={0} max={100} value={form.proficiencyPercent} onChange={e => set('proficiencyPercent', Number(e.target.value))} />
      </div>
      <div style={fieldWrap}>
        <label style={labelStyle}>Icon URL (optional)</label>
        <input style={inputStyle} value={form.iconUrl} onChange={e => set('iconUrl', e.target.value)} placeholder="https://..." />
      </div>
      <div style={fieldWrap}>
        <label style={labelStyle}>Display Order</label>
        <input style={inputStyle} type="number" value={form.displayOrder} onChange={e => set('displayOrder', Number(e.target.value))} />
      </div>
      <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
        <button className="btn-primary" style={{ fontSize: '0.85rem', padding: '8px 20px' }} disabled={loading || !form.name.trim() || !form.category.trim()}
          onClick={() => onSubmit(form)}>
          {loading ? 'Saving…' : <><FaCheck style={{ marginRight: '6px' }} />Save Skill</>}
        </button>
        <button onClick={onCancel} style={{ padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem', background: 'none', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
          Cancel
        </button>
      </div>
    </div>
  )
}

// ─── MODAL WRAPPER ─────────────────────────────────────────────────────────────
function Modal({ title, onClose, children }) {
  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
        onClick={onClose}>
        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
          onClick={e => e.stopPropagation()}
          style={{ background: 'var(--bg-primary)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem', width: '100%', maxWidth: '640px', maxHeight: '90vh', overflowY: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>{title}</h3>
            <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '1.2rem' }}><FaTimes /></button>
          </div>
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

// ─── PROJECTS TAB ──────────────────────────────────────────────────────────────
function ProjectsTab() {
  const queryClient = useQueryClient()
  const [modal, setModal] = useState(null)   // null | { mode: 'add' } | { mode: 'edit', item }

  const { data: projects, isLoading } = useQuery({
    queryKey: ['admin-projects'],
    queryFn:  () => portfolioApi.getProjects(0, 50),
  })

  const createMut = useMutation({
    mutationFn: portfolioApi.createProject,
    onSuccess:  () => { toast.success('Project created!'); setModal(null); queryClient.invalidateQueries({ queryKey: ['admin-projects'] }) },
    onError:    () => toast.error('Failed to create project'),
  })

  const updateMut = useMutation({
    mutationFn: ({ id, data }) => portfolioApi.updateProject(id, data),
    onSuccess:  () => { toast.success('Project updated!'); setModal(null); queryClient.invalidateQueries({ queryKey: ['admin-projects'] }) },
    onError:    () => toast.error('Failed to update project'),
  })

  const deleteMut = useMutation({
    mutationFn: portfolioApi.deleteProject,
    onSuccess:  () => { toast.success('Project deleted'); queryClient.invalidateQueries({ queryKey: ['admin-projects'] }) },
    onError:    () => toast.error('Failed to delete project'),
  })

  const handleDelete = (id, title) => {
    if (window.confirm(`Delete "${title}"? This cannot be undone.`)) deleteMut.mutate(id)
  }

  const statusColor = { COMPLETED: '#22c55e', IN_PROGRESS: '#f59e0b', ARCHIVED: '#6b7280' }
  const list = projects?.content ?? projects ?? []

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <h2 style={{ fontWeight: 700, fontSize: '1rem' }}>Projects ({list.length})</h2>
        <button className="btn-primary" style={{ fontSize: '0.8rem', padding: '7px 14px', display: 'flex', alignItems: 'center', gap: '6px' }}
          onClick={() => setModal({ mode: 'add' })}>
          <FaPlus /> Add Project
        </button>
      </div>

      {isLoading ? <LoadingSpinner /> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {list.map(p => (
            <motion.div key={p.id} className="card" whileHover={{ x: 2 }}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{p.title}</span>
                  <span style={{ fontSize: '0.65rem', padding: '2px 7px', borderRadius: '999px', background: `${statusColor[p.status]}22`, color: statusColor[p.status], fontWeight: 600 }}>{p.status}</span>
                  {p.featured && <span style={{ fontSize: '0.65rem', padding: '2px 7px', borderRadius: '999px', background: 'rgba(99,102,241,0.15)', color: 'var(--accent-light)', fontWeight: 600 }}>⭐ Featured</span>}
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.summary || p.description}</p>
                {p.techStack && <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '4px', opacity: 0.7 }}>{p.techStack}</p>}
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                <button onClick={() => setModal({ mode: 'edit', item: p })}
                  style={{ padding: '6px 10px', borderRadius: '7px', cursor: 'pointer', fontSize: '0.75rem', background: 'none', border: '1px solid var(--border)', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <FaEdit /> Edit
                </button>
                <button onClick={() => handleDelete(p.id, p.title)}
                  style={{ padding: '6px 10px', borderRadius: '7px', cursor: 'pointer', fontSize: '0.75rem', background: 'none', border: '1px solid #ef444444', color: '#ef4444', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <FaTrash />
                </button>
              </div>
            </motion.div>
          ))}
          {list.length === 0 && <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem' }}>No projects yet. Add your first one!</p>}
        </div>
      )}

      {modal?.mode === 'add' && (
        <Modal title="Add New Project" onClose={() => setModal(null)}>
          <ProjectForm
            onSubmit={data => createMut.mutate(data)}
            onCancel={() => setModal(null)}
            loading={createMut.isPending}
          />
        </Modal>
      )}

      {modal?.mode === 'edit' && (
        <Modal title="Edit Project" onClose={() => setModal(null)}>
          <ProjectForm
            initial={{ ...emptyProject, ...modal.item, startDate: modal.item.startDate?.slice(0, 10) ?? '', endDate: modal.item.endDate?.slice(0, 10) ?? '' }}
            onSubmit={data => updateMut.mutate({ id: modal.item.id, data })}
            onCancel={() => setModal(null)}
            loading={updateMut.isPending}
          />
        </Modal>
      )}
    </div>
  )
}

// ─── SKILLS TAB ────────────────────────────────────────────────────────────────
// NOTE: portfolioApi currently has no createSkill/updateSkill/deleteSkill.
// Add them to portfolioApi.js — see comment below the component.
function SkillsTab() {
  const queryClient = useQueryClient()
  const [modal, setModal] = useState(null)

  const { data: grouped, isLoading } = useQuery({
    queryKey: ['admin-skills'],
    queryFn:  portfolioApi.getSkillsGrouped,
  })

  // Flatten grouped map → array
  const skills = grouped ? Object.entries(grouped).flatMap(([cat, items]) => items.map(s => ({ ...s, category: cat }))) : []

  const createMut = useMutation({
    mutationFn: portfolioApi.createSkill,
    onSuccess:  () => { toast.success('Skill added!'); setModal(null); queryClient.invalidateQueries({ queryKey: ['admin-skills'] }) },
    onError:    () => toast.error('Failed to add skill'),
  })

  const updateMut = useMutation({
    mutationFn: ({ id, data }) => portfolioApi.updateSkill(id, data),
    onSuccess:  () => { toast.success('Skill updated!'); setModal(null); queryClient.invalidateQueries({ queryKey: ['admin-skills'] }) },
    onError:    () => toast.error('Failed to update skill'),
  })

  const deleteMut = useMutation({
    mutationFn: portfolioApi.deleteSkill,
    onSuccess:  () => { toast.success('Skill deleted'); queryClient.invalidateQueries({ queryKey: ['admin-skills'] }) },
    onError:    () => toast.error('Failed to delete skill'),
  })

  const handleDelete = (id, name) => {
    if (window.confirm(`Delete "${name}"?`)) deleteMut.mutate(id)
  }

  const levelColor = { BEGINNER: '#6b7280', INTERMEDIATE: '#3b82f6', ADVANCED: '#8b5cf6', EXPERT: '#22c55e' }
  const categories = grouped ? Object.keys(grouped) : []

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <h2 style={{ fontWeight: 700, fontSize: '1rem' }}>Skills ({skills.length})</h2>
        <button className="btn-primary" style={{ fontSize: '0.8rem', padding: '7px 14px', display: 'flex', alignItems: 'center', gap: '6px' }}
          onClick={() => setModal({ mode: 'add' })}>
          <FaPlus /> Add Skill
        </button>
      </div>

      {isLoading ? <LoadingSpinner /> : (
        <div>
          {categories.map(cat => (
            <div key={cat} style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-secondary)', marginBottom: '0.6rem' }}>{cat}</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {(grouped[cat] ?? []).map(s => (
                  <motion.div key={s.id} className="card" whileHover={{ x: 2 }}
                    style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1rem' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{s.name}</span>
                        <span style={{ fontSize: '0.65rem', padding: '1px 7px', borderRadius: '999px', background: `${levelColor[s.level]}22`, color: levelColor[s.level], fontWeight: 600 }}>{s.level}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ flex: 1, height: '4px', background: 'var(--bg-hover)', borderRadius: '2px', maxWidth: '160px' }}>
                          <div style={{ width: `${s.proficiencyPercent ?? 0}%`, height: '100%', background: 'var(--accent)', borderRadius: '2px' }} />
                        </div>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{s.proficiencyPercent ?? 0}%</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button onClick={() => setModal({ mode: 'edit', item: { ...s, category: cat } })}
                        style={{ padding: '5px 10px', borderRadius: '7px', cursor: 'pointer', fontSize: '0.75rem', background: 'none', border: '1px solid var(--border)', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <FaEdit />
                      </button>
                      <button onClick={() => handleDelete(s.id, s.name)}
                        style={{ padding: '5px 10px', borderRadius: '7px', cursor: 'pointer', fontSize: '0.75rem', background: 'none', border: '1px solid #ef444444', color: '#ef4444', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <FaTrash />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
          {skills.length === 0 && <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem' }}>No skills yet. Add your first one!</p>}
        </div>
      )}

      {modal?.mode === 'add' && (
        <Modal title="Add New Skill" onClose={() => setModal(null)}>
          <SkillForm
            onSubmit={data => createMut.mutate(data)}
            onCancel={() => setModal(null)}
            loading={createMut.isPending}
          />
        </Modal>
      )}

      {modal?.mode === 'edit' && (
        <Modal title="Edit Skill" onClose={() => setModal(null)}>
          <SkillForm
            initial={{ ...emptySkill, ...modal.item }}
            onSubmit={data => updateMut.mutate({ id: modal.item.id, data })}
            onCancel={() => setModal(null)}
            loading={updateMut.isPending}
          />
        </Modal>
      )}
    </div>
  )
}

// ─── MESSAGES TAB (original logic, extracted) ──────────────────────────────────
function MessagesTab() {
  const queryClient = useQueryClient()
  const [selected, setSelected] = useState(null)
  const [reply, setReply]       = useState('')

  const { data: messages, isLoading } = useQuery({
    queryKey: ['messages'],
    queryFn:  () => contactApi.getMessages(0, 20),
  })

  const markRead = useMutation({
    mutationFn: id => contactApi.markRead(id),
    onSuccess:  () => queryClient.invalidateQueries({ queryKey: ['messages'] }),
  })
  const sendReply = useMutation({
    mutationFn: ({ id, content }) => contactApi.reply(id, content),
    onSuccess:  () => { toast.success('Reply saved'); setReply(''); queryClient.invalidateQueries({ queryKey: ['messages'] }) },
  })
  const markSpam = useMutation({
    mutationFn: id => contactApi.markSpam(id),
    onSuccess:  () => { toast.success('Marked as spam'); setSelected(null); queryClient.invalidateQueries({ queryKey: ['messages'] }) },
  })

  const msgs = messages?.content ?? []

  return (
    <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 1fr' : '1fr', gap: '1.5rem' }}>
      <div>
        <h2 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '1rem' }}>Inbox ({msgs.length})</h2>
        {isLoading ? <LoadingSpinner /> : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {msgs.map(msg => (
              <motion.div key={msg.id} className="card" whileHover={{ x: 2 }}
                onClick={() => { setSelected(msg); if (msg.status === 'UNREAD') markRead.mutate(msg.id) }}
                style={{ cursor: 'pointer', borderColor: selected?.id === msg.id ? 'var(--accent)' : 'var(--border)', borderLeft: msg.status === 'UNREAD' ? '3px solid var(--accent)' : undefined }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <p style={{ fontWeight: msg.status === 'UNREAD' ? 700 : 500, fontSize: '0.9rem', marginBottom: '0.2rem' }}>{msg.senderName}</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{msg.email}</p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.4rem' }}>
                    <span style={{ fontSize: '0.7rem', padding: '2px 8px', borderRadius: '999px', background: msg.status === 'UNREAD' ? 'rgba(99,102,241,0.2)' : 'var(--bg-secondary)', color: msg.status === 'UNREAD' ? 'var(--accent-light)' : 'var(--text-secondary)' }}>{msg.status}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{new Date(msg.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                {msg.subject && <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>{msg.subject}</p>}
              </motion.div>
            ))}
            {msgs.length === 0 && <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem' }}>No messages yet.</p>}
          </div>
        )}
      </div>

      {selected && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="card" style={{ alignSelf: 'flex-start', position: 'sticky', top: '80px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <div>
              <h3 style={{ fontWeight: 700, marginBottom: '0.2rem' }}>{selected.senderName}</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{selected.email}</p>
            </div>
            <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '1.2rem' }}>✕</button>
          </div>
          {selected.subject && <p style={{ fontWeight: 600, marginBottom: '0.75rem', fontSize: '0.9rem' }}>{selected.subject}</p>}
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.5rem', padding: '1rem', background: 'var(--bg-secondary)', borderRadius: '8px' }}>{selected.message}</p>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Save reply note</label>
            <textarea className="input-field" rows={3} value={reply} onChange={e => setReply(e.target.value)} placeholder="Write your reply..." style={{ resize: 'vertical' }} />
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button className="btn-primary" style={{ fontSize: '0.85rem', padding: '8px 16px' }} disabled={!reply.trim()}
              onClick={() => sendReply.mutate({ id: selected.id, content: reply })}>Save Reply</button>
            <button onClick={() => markSpam.mutate(selected.id)}
              style={{ padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem', background: 'none', border: '1px solid #ef444444', color: '#ef4444' }}>Mark Spam</button>
          </div>
        </motion.div>
      )}
    </div>
  )
}

// ─── MAIN DASHBOARD ────────────────────────────────────────────────────────────
const TABS = ['Messages', 'Projects', 'Skills']

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('Messages')

  const { data: summary, isLoading } = useQuery({
    queryKey: ['dashboard-summary'],
    queryFn:  contactApi.getDashboard,
    refetchInterval: 60_000,
  })

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 1.5rem' }}>

        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h1 style={{ fontWeight: 700, fontSize: '1.6rem' }}>Dashboard</h1>
          {summary?.portfolioServiceStatus === 'DEGRADED' && (
            <p style={{ color: '#f59e0b', fontSize: '0.875rem', marginTop: '0.25rem' }}>⚠ Portfolio service degraded — showing cached data</p>
          )}
        </div>

        {/* Stats */}
        {!isLoading && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
            <StatCard label="Unread Messages" icon={<FaEnvelope />}       value={summary?.unreadMessages ?? 0} />
            <StatCard label="Total Projects"  icon={<FaProjectDiagram />}  value={summary?.totalProjects ?? 0} />
            <StatCard label="Skills Listed"   icon={<FaCode />}            value={summary?.totalSkills ?? 0} />
            <StatCard label="Experience"      icon={<FaBriefcase />}       value={`${summary?.totalExperiences ?? 0} role${summary?.totalExperiences !== 1 ? 's' : ''}`} />
          </div>
        )}

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.75rem', borderBottom: '1px solid var(--border)', paddingBottom: '0' }}>
          {TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              style={{
                padding: '8px 18px', background: 'none', border: 'none', cursor: 'pointer',
                fontSize: '0.875rem', fontWeight: activeTab === tab ? 700 : 500,
                color: activeTab === tab ? 'var(--accent-light)' : 'var(--text-secondary)',
                borderBottom: activeTab === tab ? '2px solid var(--accent)' : '2px solid transparent',
                marginBottom: '-1px', transition: 'all 0.15s',
              }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
            {activeTab === 'Messages' && <MessagesTab />}
            {activeTab === 'Projects' && <ProjectsTab />}
            {activeTab === 'Skills'   && <SkillsTab />}
          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  )
}
