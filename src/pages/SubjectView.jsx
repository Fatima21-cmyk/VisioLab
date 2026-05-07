import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useProgress } from '../hooks/useProgress'
import { useSubject } from '../hooks/useCurriculum'
import Navbar from '../components/layout/Navbar'

export default function SubjectView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { isCompleted } = useProgress(user?.id)
  const { subject, loading } = useSubject(id)

  if (loading) return (
    <div style={{ minHeight:'100vh', background:'var(--bg)' }}>
      <Navbar />
      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', padding:'4rem' }}>
        <div style={{ color:'var(--muted)', fontSize:'0.9rem' }}>Loading subject…</div>
      </div>
    </div>
  )

  if (!subject) return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', display:'flex', alignItems:'center',
      justifyContent:'center' }}>
      <div style={{ textAlign:'center' }}>
        <div style={{ fontSize:'2rem', marginBottom:'1rem' }}>🔍</div>
        <p style={{ color:'var(--muted)' }}>Subject not found.</p>
        <button className="btn" style={{ marginTop:'1rem' }} onClick={() => navigate('/dashboard')}>
          ← Back to Dashboard
        </button>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)' }}>
      <Navbar />

      {/* Header */}
      <div style={{ background:'linear-gradient(135deg,#ede5d8,#e4dbd0)',
        borderBottom:'1px solid rgba(140,120,100,0.3)', padding:'1.75rem 2rem' }}>
        <div style={{ maxWidth:'960px', margin:'0 auto' }}>
          <button onClick={() => navigate('/dashboard')}
            style={{ background:'none', border:'none', cursor:'pointer', color:'var(--muted)',
              fontSize:'13px', fontFamily:'var(--font)', marginBottom:'10px', padding:0 }}>
            ← Dashboard
          </button>
          <div style={{ display:'flex', alignItems:'center', gap:'14px' }}>
            <div style={{ width:'52px', height:'52px', borderRadius:'14px', background:subject.bg,
              display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.6rem',
              border:`1.5px solid ${subject.color}30` }}>{subject.icon}</div>
            <div>
              <h1 style={{ fontSize:'1.5rem', fontWeight:700, color:'var(--text)' }}>{subject.name}</h1>
              <p style={{ color:'var(--muted)', fontSize:'0.88rem' }}>Class 9 · Punjab Board · {subject.chapters.length} chapters</p>
            </div>
          </div>
        </div>
      </div>

      {/* Chapters */}
      <div style={{ maxWidth:'960px', margin:'0 auto', padding:'2rem' }}>
        <div style={{ fontSize:'11px', fontWeight:600, letterSpacing:'2px', color:'var(--muted)',
          textTransform:'uppercase', marginBottom:'1.25rem' }}>Chapters</div>

        <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
          {subject.chapters.map((chapter, idx) => {
            const totalT = chapter.topics.length
            const doneT  = chapter.topics.filter(t => isCompleted(t.id)).length
            const pct    = totalT ? Math.round((doneT / totalT) * 100) : 0
            const animT  = chapter.topics.filter(t => t.animation).length

            return (
              <div key={chapter.id} className="card"
                style={{ display:'flex', alignItems:'center', gap:'16px', padding:'1.25rem 1.5rem',
                  cursor:'pointer', transition:'all 0.2s' }}
                onClick={() => navigate(`/chapter/${chapter.id}`)}
                onMouseEnter={e => { e.currentTarget.style.transform='translateX(4px)'; e.currentTarget.style.borderColor=subject.color+'50' }}
                onMouseLeave={e => { e.currentTarget.style.transform='translateX(0)'; e.currentTarget.style.borderColor='' }}>

                {/* Chapter number */}
                <div style={{ minWidth:'44px', height:'44px', borderRadius:'12px',
                  background:subject.bg, border:`1.5px solid ${subject.color}25`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:'14px', fontWeight:700, color:subject.color, flexShrink:0 }}>
                  {String(idx + 1).padStart(2,'0')}
                </div>

                {/* Info */}
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:600, fontSize:'0.95rem', color:'var(--text)',
                    marginBottom:'4px', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
                    {chapter.title}
                  </div>
                  <div style={{ display:'flex', gap:'8px', alignItems:'center', flexWrap:'wrap' }}>
                    <span style={{ fontSize:'11px', color:'var(--muted)' }}>{totalT} topics</span>
                    {animT > 0 && (
                      <span style={{ fontSize:'11px', color:'#a03030' }}>🎬 {animT} animations</span>
                    )}
                    {doneT > 0 && (
                      <span style={{ fontSize:'11px', color:'#1a6030' }}>✓ {doneT}/{totalT} done</span>
                    )}
                  </div>
                </div>

                {/* Progress */}
                <div style={{ minWidth:'80px', textAlign:'right' }}>
                  <div style={{ fontSize:'13px', fontWeight:600, color: pct===100 ? '#1a6030' : 'var(--muted)',
                    marginBottom:'5px' }}>{pct}%</div>
                  <div style={{ background:'var(--bg2)', borderRadius:'4px', height:'4px', overflow:'hidden' }}>
                    <div style={{ width:`${pct}%`, height:'100%', background:pct===100 ? '#1a6030' : subject.color,
                      borderRadius:'4px', transition:'width 0.5s' }}/>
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
