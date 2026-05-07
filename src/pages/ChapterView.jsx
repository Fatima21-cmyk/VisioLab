import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useProgress } from '../hooks/useProgress'
import { useChapter } from '../hooks/useCurriculum'
import Navbar from '../components/layout/Navbar'

export default function ChapterView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { isCompleted } = useProgress(user?.id)
  const { chapter, loading } = useChapter(id)

  if (loading) return (
    <div style={{ minHeight:'100vh', background:'var(--bg)' }}>
      <Navbar />
      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', padding:'4rem' }}>
        <div style={{ color:'var(--muted)', fontSize:'0.9rem' }}>Loading chapter…</div>
      </div>
    </div>
  )

  if (!chapter) return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', display:'flex',
      alignItems:'center', justifyContent:'center' }}>
      <div style={{ textAlign:'center' }}>
        <div style={{ fontSize:'2rem', marginBottom:'1rem' }}>🔍</div>
        <p style={{ color:'var(--muted)' }}>Chapter not found.</p>
        <button className="btn" style={{ marginTop:'1rem' }} onClick={() => navigate('/dashboard')}>
          ← Dashboard
        </button>
      </div>
    </div>
  )

  const subject = chapter.subject
  const doneT   = chapter.topics.filter(t => isCompleted(t.id)).length
  const pct     = chapter.topics.length ? Math.round((doneT / chapter.topics.length) * 100) : 0

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)' }}>
      <Navbar />

      {/* Header */}
      <div style={{ background:'linear-gradient(135deg,#ede5d8,#e4dbd0)',
        borderBottom:'1px solid rgba(140,120,100,0.3)', padding:'1.75rem 2rem' }}>
        <div style={{ maxWidth:'960px', margin:'0 auto' }}>
          {/* Breadcrumb */}
          <div style={{ display:'flex', gap:'6px', alignItems:'center', marginBottom:'10px',
            fontSize:'13px', color:'var(--muted)' }}>
            <span style={{ cursor:'pointer' }} onClick={() => navigate('/dashboard')}>Dashboard</span>
            <span>›</span>
            <span style={{ cursor:'pointer' }} onClick={() => navigate(`/subject/${subject.id}`)}>
              {subject.icon} {subject.name}
            </span>
            <span>›</span>
            <span style={{ color:'var(--text)', fontWeight:500 }}>{chapter.title}</span>
          </div>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'1rem' }}>
            <h1 style={{ fontSize:'1.4rem', fontWeight:700, color:'var(--text)' }}>{chapter.title}</h1>
            <div style={{ fontSize:'13px', color: pct===100 ? '#1a6030' : 'var(--muted)',
              fontWeight:600 }}>{doneT}/{chapter.topics.length} topics completed</div>
          </div>
        </div>
      </div>

      {/* Topics list */}
      <div style={{ maxWidth:'960px', margin:'0 auto', padding:'2rem' }}>
        <div style={{ fontSize:'11px', fontWeight:600, letterSpacing:'2px', color:'var(--muted)',
          textTransform:'uppercase', marginBottom:'1.25rem' }}>Topics</div>

        <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
          {chapter.topics.map((topic, idx) => {
            const done = isCompleted(topic.id)
            return (
              <div key={topic.id} className="card"
                style={{ display:'flex', alignItems:'center', gap:'16px', padding:'1.15rem 1.5rem',
                  cursor:'pointer', transition:'all 0.2s',
                  borderColor: done ? 'rgba(26,96,48,0.25)' : '' }}
                onClick={() => navigate(`/topic/${topic.id}`)}
                onMouseEnter={e => { e.currentTarget.style.transform='translateX(4px)'; e.currentTarget.style.borderColor=subject.color+'40' }}
                onMouseLeave={e => { e.currentTarget.style.transform='translateX(0)'; e.currentTarget.style.borderColor= done ? 'rgba(26,96,48,0.25)' : '' }}>

                {/* Number / check */}
                <div style={{ minWidth:'38px', height:'38px', borderRadius:'10px',
                  background: done ? 'rgba(26,96,48,0.1)' : subject.bg,
                  border:`1.5px solid ${done ? 'rgba(26,96,48,0.3)' : subject.color+'25'}`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:'13px', fontWeight:700,
                  color: done ? '#1a6030' : subject.color, flexShrink:0 }}>
                  {done ? '✓' : idx + 1}
                </div>

                {/* Title */}
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:600, fontSize:'0.92rem', color:'var(--text)', marginBottom:'3px' }}>
                    {topic.title}
                  </div>
                  <div style={{ display:'flex', gap:'8px' }}>
                    {topic.animation && (
                      <span style={{ fontSize:'10px', color:'#a03030', background:'rgba(160,48,48,0.08)',
                        border:'1px solid rgba(160,48,48,0.2)', padding:'2px 8px', borderRadius:'10px', fontWeight:600 }}>
                        🎬 Animated
                      </span>
                    )}
                    {done && (
                      <span style={{ fontSize:'10px', color:'#1a6030', background:'rgba(26,96,48,0.08)',
                        border:'1px solid rgba(26,96,48,0.2)', padding:'2px 8px', borderRadius:'10px', fontWeight:600 }}>
                        ✓ Completed
                      </span>
                    )}
                  </div>
                </div>

                <div style={{ color:'var(--muted)', fontSize:'18px', flexShrink:0 }}>›</div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
