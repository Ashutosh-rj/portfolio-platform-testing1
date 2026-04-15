import { useState }   from 'react'
import { motion }     from 'framer-motion'
import toast          from 'react-hot-toast'
import { contactApi } from '../api/contactApi'
import { analytics }  from '../hooks/useAnalytics'
import { useSEO }     from '../hooks/useSEO'
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa'

export default function Contact() {
  useSEO({ title: 'Contact | Ashutosh Raj', description: 'Get in touch with Ashutosh Raj — Java Backend Engineer open to full-time SDE roles.', path: '/contact' })
  const [form, setForm]       = useState({ senderName: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      await contactApi.send(form)
      analytics.contactSubmit()
      toast.success("Message sent! I'll get back to you soon.")
      setForm({ senderName: '', email: '', subject: '', message: '' })
    }
    // } catch (err) {
    //   toast.error(err.response?.data?.message || 'Something went wrong.')
    // } 
    catch (err) {
  const res = err.response?.data
  if (res?.data && typeof res.data === 'object') {
    // Shows each field error separately e.g. "Name is required", "size must be between 10 and 3000"
    Object.values(res.data).forEach(msg => toast.error(msg, { duration: 4000 }))
  } else {
    toast.error(res?.message || 'Something went wrong.')
  }
}
    finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem 1.5rem' }}>
        <div style={{ marginBottom: '3rem' }}>
          <h1 className="section-title">Get In Touch</h1>
          <p className="section-subtitle">Open to full-time backend roles, interesting projects, and collaborations.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.5fr)', gap: '2.5rem', alignItems: 'start' }}>
          <div>
            <div className="card" style={{ marginBottom: '1.25rem' }}>
              <h3 style={{ fontWeight: 600, marginBottom: '1rem' }}>Let's connect</h3>
              {[
                { icon: <FaEnvelope />, label: 'ashutoshsharma5161@gmail.com', href: 'mailto:ashutoshsharma5161@gmail.com' },
                { icon: <FaLinkedin />, label: 'linkedin.com/in/rajashutosh', href: 'https://linkedin.com/in/rajashutosh' },
                { icon: <FaGithub />,  label: 'github.com/Ashutosh-rj', href: 'https://github.com/Ashutosh-rj' },
              ].map(({ icon, label, href }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.6rem 0', color: 'var(--text-secondary)', fontSize: '0.875rem', textDecoration: 'none', borderBottom: '1px solid var(--border)', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-light)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
                  <span style={{ color: 'var(--accent)', fontSize: '1rem' }}>{icon}</span>
                  {label}
                </a>
              ))}
            </div>
            <div className="card">
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                Currently interning at <strong style={{ color: 'var(--text-primary)' }}>Mphasis</strong> as a Java Backend Engineer. Open to full-time backend or SDE roles.
              </p>
            </div>
          </div>
          <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Your name *</label>
                <input className="input-field" name="senderName" required value={form.senderName} onChange={handleChange} placeholder="Jane Smith" />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Email *</label>
                <input className="input-field" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="jane@company.com" />
              </div>
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Subject</label>
              <input className="input-field" name="subject" value={form.subject} onChange={handleChange} placeholder="Backend role at your company" />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Message *</label>
              <textarea className="input-field" name="message" required rows={5} minLength={10} value={form.message} onChange={handleChange} placeholder="Tell me about the role or project..." style={{ resize: 'vertical' }} />
            </div>
            <button type="submit" className="btn-primary" disabled={loading} style={{ opacity: loading ? 0.7 : 1, cursor: loading ? 'wait' : 'pointer' }}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </motion.form>
        </div>
      </div>
    </div>
  )
}
