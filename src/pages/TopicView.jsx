import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useProgress } from '../hooks/useProgress'
import { useTopic } from '../hooks/useCurriculum'
import Navbar from '../components/layout/Navbar'
import Chem9thTemplate from '../components/animation/Chem9thTemplate'

export default function TopicView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { markCompleted, isCompleted } = useProgress(user?.id)
  const { topic, loading } = useTopic(id)

  if (loading) return (
    <div style={{ minHeight:'100vh', background:'var(--bg)' }}>
      <Navbar />
      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', padding:'4rem' }}>
        <div style={{ color:'var(--muted)', fontSize:'0.9rem' }}>Loading topic…</div>
      </div>
    </div>
  )

  if (!topic) return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', display:'flex',
      alignItems:'center', justifyContent:'center' }}>
      <div style={{ textAlign:'center' }}>
        <div style={{ fontSize:'2rem', marginBottom:'1rem' }}>🔍</div>
        <p style={{ color:'var(--muted)' }}>Topic not found.</p>
        <button className="btn" style={{ marginTop:'1rem' }} onClick={() => navigate('/dashboard')}>
          ← Dashboard
        </button>
      </div>
    </div>
  )

  const subject = topic.subject
  const chapter = topic.chapter
  const done    = isCompleted(topic.id)

  // Find prev / next topic
  const allTopics = chapter.topics
  const curIdx    = allTopics.findIndex(t => t.id === topic.id)
  const prevTopic = allTopics[curIdx - 1]
  const nextTopic = allTopics[curIdx + 1]

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)' }}>
      <Navbar />

      {/* Header */}
      <div style={{ background:'linear-gradient(135deg,#ede5d8,#e4dbd0)',
        borderBottom:'1px solid rgba(140,120,100,0.3)', padding:'1.5rem 2rem' }}>
        <div style={{ maxWidth:'960px', margin:'0 auto' }}>
          {/* Breadcrumb */}
          <div style={{ display:'flex', gap:'6px', alignItems:'center', marginBottom:'10px',
            fontSize:'12px', color:'var(--muted)', flexWrap:'wrap' }}>
            <span style={{ cursor:'pointer' }} onClick={() => navigate('/dashboard')}>Dashboard</span>
            <span>›</span>
            <span style={{ cursor:'pointer' }} onClick={() => navigate(`/subject/${subject.id}`)}>
              {subject.icon} {subject.name}
            </span>
            <span>›</span>
            <span style={{ cursor:'pointer' }} onClick={() => navigate(`/chapter/${chapter.id}`)}>
              {chapter.title}
            </span>
            <span>›</span>
            <span style={{ color:'var(--text)', fontWeight:500 }}>{topic.title}</span>
          </div>

          <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between',
            flexWrap:'wrap', gap:'1rem' }}>
            <div>
              <h1 style={{ fontSize:'1.4rem', fontWeight:700, color:'var(--text)', marginBottom:'6px' }}>
                {topic.title}
              </h1>
              <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
                <span style={{ fontSize:'11px', color:subject.color, background:subject.bg,
                  border:`1px solid ${subject.color}25`, padding:'3px 10px', borderRadius:'20px', fontWeight:600 }}>
                  {subject.name}
                </span>
                {topic.animation && (
                  <span style={{ fontSize:'11px', color:'#a03030', background:'rgba(160,48,48,0.08)',
                    border:'1px solid rgba(160,48,48,0.2)', padding:'3px 10px', borderRadius:'20px', fontWeight:600 }}>
                    🎬 Animated Reaction
                  </span>
                )}
                {done && (
                  <span style={{ fontSize:'11px', color:'#1a6030', background:'rgba(26,96,48,0.08)',
                    border:'1px solid rgba(26,96,48,0.2)', padding:'3px 10px', borderRadius:'20px', fontWeight:600 }}>
                    ✓ Completed
                  </span>
                )}
              </div>
            </div>

            {!done && (
              <button className="btn"
                onClick={() => markCompleted(topic.id)}
                style={{ color:'#1a6030', borderColor:'rgba(26,96,48,0.3)',
                  background:'rgba(26,96,48,0.06)', whiteSpace:'nowrap' }}>
                ✓ Mark as Completed
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth:'960px', margin:'0 auto', padding:'2rem' }}>

        {/* Explanation card */}
        <div style={{ background:'var(--card)', border:'1.5px solid var(--border)',
          borderRadius:'16px', padding:'1.75rem', marginBottom:'1.75rem' }}>
          <div style={{ fontSize:'11px', fontWeight:600, letterSpacing:'2px', color:'var(--muted)',
            textTransform:'uppercase', marginBottom:'1rem' }}>📖 Explanation</div>
          <p style={{ fontSize:'0.95rem', color:'var(--text)', lineHeight:1.85, whiteSpace:'pre-wrap' }}>
            {topic.exp}
          </p>
        </div>

        {/* Formula card with per-symbol breakdown */}
        {topic.formula && (
          <div style={{ background:'linear-gradient(135deg,#fff4d8,#fce2bf)',
            border:'1.5px solid rgba(160,90,30,0.35)', borderLeft:'4px solid #c87030',
            borderRadius:'16px', padding:'1.5rem 1.75rem', marginBottom:'1.75rem',
            boxShadow:'0 1px 0 rgba(0,0,0,0.03)' }}>
            <div style={{ fontSize:'11px', fontWeight:700, letterSpacing:'2px', color:'#7a4a18',
              textTransform:'uppercase', marginBottom:'0.85rem' }}>🧮 Formula</div>
            <div style={{ background:'#1c1a18', borderRadius:'10px', padding:'1rem 1.2rem',
              fontFamily:'var(--mono)', fontSize:'1.05rem', color:'#ffd590',
              lineHeight:1.7, marginBottom:'1rem', whiteSpace:'pre-wrap' }}>
              {topic.formula.raw}
            </div>
            {topic.formula.symbols && topic.formula.symbols.length > 0 && (
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',
                gap:'0.6rem' }}>
                {topic.formula.symbols.map(([sym, def], i) => (
                  <div key={i} style={{ background:'rgba(255,255,255,0.55)',
                    border:'1px solid rgba(160,90,30,0.25)', borderRadius:'10px',
                    padding:'0.55rem 0.8rem', display:'flex', gap:'0.7rem', alignItems:'flex-start' }}>
                    <span style={{ fontFamily:'var(--mono)', fontSize:'0.95rem', fontWeight:700,
                      color:'#a04818', minWidth:'48px' }}>{sym}</span>
                    <span style={{ fontSize:'0.82rem', color:'#3a2a18', lineHeight:1.5 }}>{def}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Animation — driven entirely by topic.animation = { template, params } */}
        {topic.animation && (
          <div className="fade-up" style={{ marginBottom:'1.75rem' }}>
            <div style={{ fontSize:'11px', fontWeight:600, letterSpacing:'2px', color:'var(--muted)',
              textTransform:'uppercase', marginBottom:'1rem' }}>🎬 Animated Reaction</div>
            <Chem9thTemplate
              template={topic.animation.template}
              params={topic.animation.params}
            />
          </div>
        )}

        {/* Real-life example */}
        {topic.example && (
          <div style={{ background:'linear-gradient(135deg,#e3f1e1,#d6ead2)',
            border:'1.5px solid rgba(40,110,60,0.35)', borderLeft:'4px solid #2a7a3e',
            borderRadius:'16px', padding:'1.4rem 1.7rem', marginBottom:'1.75rem' }}>
            <div style={{ fontSize:'11px', fontWeight:700, letterSpacing:'2px', color:'#1a5028',
              textTransform:'uppercase', marginBottom:'0.6rem' }}>🌍 Real-Life Example</div>
            <p style={{ fontSize:'0.93rem', color:'#1c3022', lineHeight:1.75, margin:0 }}>
              {topic.example}
            </p>
          </div>
        )}

        {/* Key points / quick recall cards */}
        {topic.keyPoints && topic.keyPoints.length > 0 && (
          <div style={{ marginBottom:'1.75rem' }}>
            <div style={{ fontSize:'11px', fontWeight:600, letterSpacing:'2px', color:'var(--muted)',
              textTransform:'uppercase', marginBottom:'0.85rem' }}>⭐ Key Points — Quick Recall</div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',
              gap:'0.7rem' }}>
              {topic.keyPoints.map((kp, i) => (
                <div key={i} style={{ background:'var(--card)',
                  border:'1.5px solid var(--border)', borderLeft:'3px solid #5040a0',
                  borderRadius:'12px', padding:'0.85rem 1rem', display:'flex', gap:'0.75rem',
                  alignItems:'flex-start' }}>
                  <span style={{ minWidth:'24px', height:'24px', borderRadius:'50%',
                    background:'rgba(80,64,160,0.15)', color:'#5040a0', display:'flex',
                    alignItems:'center', justifyContent:'center', fontSize:'11px',
                    fontWeight:700, flexShrink:0 }}>{i+1}</span>
                  <span style={{ fontSize:'0.86rem', color:'var(--text)', lineHeight:1.55 }}>{kp}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Prev / Next */}
        <div style={{ display:'flex', gap:'12px', justifyContent:'space-between',
          marginTop:'2rem', flexWrap:'wrap' }}>
          {prevTopic
            ? <button className="btn" onClick={() => navigate(`/topic/${prevTopic.id}`)}
                style={{ fontSize:'13px' }}>← {prevTopic.title}</button>
            : <div/>
          }
          {nextTopic
            ? <button className="btn primary" onClick={() => navigate(`/topic/${nextTopic.id}`)}
                style={{ fontSize:'13px' }}>{nextTopic.title} →</button>
            : <button className="btn" onClick={() => navigate(`/chapter/${chapter.id}`)}
                style={{ fontSize:'13px', color:'#1a6030', borderColor:'rgba(26,96,48,0.3)',
                  background:'rgba(26,96,48,0.06)' }}>
                ✓ Back to Chapter
              </button>
          }
        </div>
      </div>
    </div>
  )
}
