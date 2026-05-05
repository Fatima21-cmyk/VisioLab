import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useProgress } from '../hooks/useProgress'
import Navbar from '../components/layout/Navbar'
import { getTopic } from '../data/ptb9th'
import Chem9thTemplate from '../components/animation/Chem9thTemplate'

export default function TopicView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { markCompleted, isCompleted } = useProgress(user?.id)
  const topic = getTopic(id)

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
                {topic.hasAnim && (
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
          <p style={{ fontSize:'0.95rem', color:'var(--text)', lineHeight:1.85 }}>
            {topic.exp}
          </p>
        </div>

        {/* Animation (chemistry topics only) */}
        {topic.hasAnim && topic.reactionId && (
          <div className="fade-up">
            <div style={{ fontSize:'11px', fontWeight:600, letterSpacing:'2px', color:'var(--muted)',
              textTransform:'uppercase', marginBottom:'1rem' }}>🎬 Animated Reaction</div>
            <Chem9thTemplate reactionId={topic.reactionId} />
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
