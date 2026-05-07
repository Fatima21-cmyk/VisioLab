import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useProgress } from '../hooks/useProgress'
import { useSubjects } from '../hooks/useCurriculum'
import Navbar from '../components/layout/Navbar'

export default function Dashboard() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { isCompleted } = useProgress(user?.id)
  const { subjects, loading, error } = useSubjects()

  if (loading) return (
    <div style={{ minHeight:'100vh', background:'var(--bg)' }}>
      <Navbar />
      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', padding:'4rem' }}>
        <div style={{ color:'var(--muted)', fontSize:'0.9rem' }}>Loading curriculum…</div>
      </div>
    </div>
  )
  if (error || !subjects) return (
    <div style={{ minHeight:'100vh', background:'var(--bg)' }}>
      <Navbar />
      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', padding:'4rem' }}>
        <div style={{ color:'#a03030', fontSize:'0.9rem' }}>
          Could not load curriculum. {error?.message || 'Please refresh.'}
        </div>
      </div>
    </div>
  )

  const totalTopics = subjects.reduce((a,s) => a + s.chapters.reduce((b,c) => b + c.topics.length, 0), 0)
  const doneTopics  = subjects.reduce((a,s) => a + s.chapters.reduce((b,c) =>
    b + c.topics.filter(t => isCompleted(t.id)).length, 0), 0)
  const pct = totalTopics ? Math.round((doneTopics / totalTopics) * 100) : 0

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)' }}>
      <Navbar />

      {/* Header */}
      <div style={{ background:'linear-gradient(135deg,#ede5d8,#e4dbd0)',
        borderBottom:'1px solid rgba(140,120,100,0.3)', padding:'1.75rem 2rem' }}>
        <div style={{ maxWidth:'1100px', margin:'0 auto' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'1rem' }}>
            <div>
              <p style={{ fontSize:'11px', fontWeight:600, letterSpacing:'2px', color:'var(--muted)',
                textTransform:'uppercase', marginBottom:'4px' }}>Welcome back</p>
              <h1 style={{ fontSize:'1.6rem', fontWeight:700, color:'var(--text)' }}>
                {user?.user_metadata?.full_name || 'Student'} 👋
              </h1>
              <p style={{ color:'var(--muted)', fontSize:'0.88rem', marginTop:'4px' }}>
                Class 9 · Punjab Board Pakistan
              </p>
            </div>

            {/* Overall progress */}
            <div style={{ background:'var(--card)', border:'1.5px solid var(--border)',
              borderRadius:'14px', padding:'1rem 1.5rem', minWidth:'200px' }}>
              <div style={{ fontSize:'11px', fontWeight:600, color:'var(--muted)',
                letterSpacing:'1px', textTransform:'uppercase', marginBottom:'8px' }}>Overall Progress</div>
              <div style={{ fontSize:'1.8rem', fontWeight:700, color:'var(--text)', marginBottom:'6px' }}>
                {pct}%
              </div>
              <div style={{ background:'var(--bg2)', borderRadius:'6px', height:'6px', overflow:'hidden' }}>
                <div style={{ width:`${pct}%`, height:'100%', background:'#4a7aaa',
                  borderRadius:'6px', transition:'width 0.6s ease' }}/>
              </div>
              <div style={{ fontSize:'11px', color:'var(--muted)', marginTop:'6px' }}>
                {doneTopics} / {totalTopics} topics
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subject grid */}
      <div style={{ maxWidth:'1100px', margin:'0 auto', padding:'2rem' }}>
        <div style={{ fontSize:'11px', fontWeight:600, letterSpacing:'2px', color:'var(--muted)',
          textTransform:'uppercase', marginBottom:'1.25rem' }}>All Subjects</div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:'16px' }}>
          {subjects.map(subject => {
            const totalT = subject.chapters.reduce((a,c) => a + c.topics.length, 0)
            const doneT  = subject.chapters.reduce((a,c) =>
              a + c.topics.filter(t => isCompleted(t.id)).length, 0)
            const subPct = totalT ? Math.round((doneT / totalT) * 100) : 0
            const animCount = subject.chapters.reduce((a,c) =>
              a + c.topics.filter(t => t.animation).length, 0)

            return (
              <div key={subject.id} className="card"
                style={{ cursor:'pointer', padding:'1.5rem', transition:'all 0.22s cubic-bezier(0.34,1.56,0.64,1)' }}
                onClick={() => navigate(`/subject/${subject.id}`)}
                onMouseEnter={e => { e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.borderColor=subject.color+'60' }}
                onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.borderColor='' }}>

                <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:'1rem' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
                    <div style={{ width:'48px', height:'48px', borderRadius:'12px',
                      background:subject.bg, display:'flex', alignItems:'center',
                      justifyContent:'center', fontSize:'1.5rem',
                      border:`1.5px solid ${subject.color}25` }}>
                      {subject.icon}
                    </div>
                    <div>
                      <div style={{ fontWeight:700, fontSize:'1rem', color:'var(--text)' }}>{subject.name}</div>
                      <div style={{ fontSize:'12px', color:'var(--muted)', marginTop:'2px' }}>Class 9 · PTB</div>
                    </div>
                  </div>
                  <span style={{ fontSize:'11px', fontWeight:600, color:subject.color,
                    background:`${subject.color}12`, border:`1px solid ${subject.color}30`,
                    padding:'3px 10px', borderRadius:'20px' }}>
                    {subject.chapters.length} chapters
                  </span>
                </div>

                <p style={{ fontSize:'13px', color:'var(--muted)', lineHeight:1.6,
                  marginBottom:'1rem' }}>{subject.desc}</p>

                {/* Stats row */}
                <div style={{ display:'flex', gap:'12px', marginBottom:'10px' }}>
                  <span style={{ fontSize:'11px', color:'var(--muted)', background:'var(--bg2)',
                    padding:'3px 8px', borderRadius:'6px' }}>{totalT} topics</span>
                  {animCount > 0 && (
                    <span style={{ fontSize:'11px', color:'#a03030', background:'rgba(160,48,48,0.08)',
                      padding:'3px 8px', borderRadius:'6px' }}>🎬 {animCount} animations</span>
                  )}
                  {doneT > 0 && (
                    <span style={{ fontSize:'11px', color:'#1a6030', background:'rgba(26,96,48,0.08)',
                      padding:'3px 8px', borderRadius:'6px' }}>✓ {doneT} done</span>
                  )}
                </div>

                {/* Progress bar */}
                <div style={{ background:'var(--bg2)', borderRadius:'6px', height:'5px', overflow:'hidden' }}>
                  <div style={{ width:`${subPct}%`, height:'100%',
                    background:subject.color, borderRadius:'6px', transition:'width 0.5s ease' }}/>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
