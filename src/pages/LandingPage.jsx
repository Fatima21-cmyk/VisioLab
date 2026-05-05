import { useNavigate } from 'react-router-dom'

const FEATURES = [
  { icon:'🎬', title:'Animated Reactions',    desc:'Watch every 9th class chemistry reaction come alive with step-by-step visual animations.' },
  { icon:'📚', title:'Full PTB Curriculum',   desc:'Chemistry, Physics, Biology and Maths — all chapters and topics for Class 9 Punjab Board.' },
  { icon:'📊', title:'Track Your Progress',   desc:'Mark topics as completed and see how far you have come in each subject.' },
  { icon:'🔬', title:'Deep Explanations',     desc:'Every topic explained in clear, simple English aligned with the Punjab Board syllabus.' },
  { icon:'⚡', title:'Instant Access',        desc:'No downloads. Open the platform and start learning immediately from any browser.' },
  { icon:'🏆', title:'Exam-Focused',          desc:'Content built around the exact reactions, laws and theorems that appear in Punjab Board exams.' },
]

const SUBJECTS = [
  { icon:'⚗️', name:'Chemistry',   color:'#a03030', topics:'40+ topics', highlight:'10 animated reactions' },
  { icon:'⚡', name:'Physics',     color:'#2c60a0', topics:'30+ topics', highlight:'Laws & equations' },
  { icon:'🔬', name:'Biology',     color:'#1a6030', topics:'25+ topics', highlight:'Cell & tissue diagrams' },
  { icon:'📐', name:'Mathematics', color:'#5040a0', topics:'20+ topics', highlight:'Algebra & geometry' },
]

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', fontFamily:'var(--font)' }}>

      {/* ── NAV ── */}
      <nav style={{ background:'var(--bg2)', borderBottom:'1px solid var(--border)',
        padding:'0 2rem', display:'flex', alignItems:'center', justifyContent:'space-between', height:'60px' }}>
        <span style={{ fontSize:'1.1rem', fontWeight:700, color:'var(--text)', letterSpacing:'-0.5px' }}>
          ⚗ PTB Science Lab
        </span>
        <div style={{ display:'flex', gap:'10px' }}>
          <button className="btn primary" onClick={() => navigate('/dashboard')}
            style={{ fontSize:'0.85rem', padding:'7px 18px' }}>Go to Dashboard →</button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <div style={{ background:'linear-gradient(135deg,#ede5d8,#e4dbd0)',
        borderBottom:'1px solid rgba(140,120,100,0.25)', padding:'5rem 2rem 4rem', textAlign:'center' }}>
        <div style={{ maxWidth:'700px', margin:'0 auto' }}>
          <div style={{ display:'inline-block', fontSize:'11px', fontWeight:600, letterSpacing:'2.5px',
            color:'#a03030', background:'rgba(160,48,48,0.08)', border:'1px solid rgba(160,48,48,0.2)',
            padding:'4px 14px', borderRadius:'20px', textTransform:'uppercase', marginBottom:'1.5rem' }}>
            Punjab Board Class 9 · 2026
          </div>
          <h1 style={{ fontSize:'clamp(2rem,5vw,3rem)', fontWeight:700, color:'var(--text)',
            lineHeight:1.2, marginBottom:'1.25rem' }}>
            Learn Science Through<br/>
            <span style={{ color:'#a03030' }}>Live Animations</span>
          </h1>
          <p style={{ fontSize:'1.1rem', color:'var(--muted)', lineHeight:1.7, marginBottom:'2rem', maxWidth:'540px', margin:'0 auto 2rem' }}>
            Every reaction, law and theorem from your 9th class Punjab Board textbook — explained with interactive animations and clear notes.
          </p>
          <div style={{ display:'flex', gap:'12px', justifyContent:'center', flexWrap:'wrap' }}>
            <button className="btn primary" onClick={() => navigate('/dashboard')}
              style={{ fontSize:'1rem', padding:'12px 28px', borderRadius:'10px' }}>
              Start Learning →
            </button>
          </div>
        </div>
      </div>

      {/* ── SUBJECT PREVIEWS ── */}
      <div style={{ maxWidth:'960px', margin:'0 auto', padding:'3.5rem 2rem 0' }}>
        <p style={{ fontSize:'11px', fontWeight:600, letterSpacing:'2.5px', color:'var(--muted)',
          textTransform:'uppercase', textAlign:'center', marginBottom:'1.5rem' }}>Subjects Covered</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:'14px', marginBottom:'3rem' }}>
          {SUBJECTS.map(s => (
            <div key={s.name} className="card" style={{ textAlign:'center', padding:'1.5rem 1rem' }}>
              <div style={{ fontSize:'2rem', marginBottom:'10px' }}>{s.icon}</div>
              <div style={{ fontWeight:700, fontSize:'1rem', color:'var(--text)', marginBottom:'4px' }}>{s.name}</div>
              <div style={{ fontSize:'12px', color:s.color, fontWeight:600, marginBottom:'6px' }}>{s.topics}</div>
              <div style={{ fontSize:'11px', color:'var(--muted)', background:'var(--bg2)',
                padding:'3px 10px', borderRadius:'20px', display:'inline-block' }}>{s.highlight}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── FEATURES ── */}
      <div style={{ maxWidth:'960px', margin:'0 auto', padding:'0 2rem 3.5rem' }}>
        <p style={{ fontSize:'11px', fontWeight:600, letterSpacing:'2.5px', color:'var(--muted)',
          textTransform:'uppercase', textAlign:'center', marginBottom:'1.5rem' }}>Why PTB Science Lab?</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(270px,1fr))', gap:'14px' }}>
          {FEATURES.map(f => (
            <div key={f.title} className="card" style={{ display:'flex', gap:'14px', alignItems:'flex-start' }}>
              <div style={{ fontSize:'1.6rem', flexShrink:0 }}>{f.icon}</div>
              <div>
                <div style={{ fontWeight:600, fontSize:'0.9rem', marginBottom:'5px' }}>{f.title}</div>
                <div style={{ fontSize:'13px', color:'var(--muted)', lineHeight:1.6 }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA ── */}
      <div style={{ background:'linear-gradient(135deg,#2c2420,#1e1c18)',
        padding:'3rem 2rem', textAlign:'center' }}>
        <h2 style={{ fontSize:'1.6rem', fontWeight:700, color:'#f0ebe3', marginBottom:'10px' }}>
          Ready to ace your exams?
        </h2>
        <p style={{ color:'rgba(200,190,180,0.7)', marginBottom:'1.5rem', fontSize:'0.95rem' }}>
          Free to start — all Class 9 content, all subjects.
        </p>
        <button className="btn primary" onClick={() => navigate('/dashboard')}
          style={{ fontSize:'1rem', padding:'12px 32px', borderRadius:'10px' }}>
          Start Learning →
        </button>
      </div>

      {/* ── FOOTER ── */}
      <div style={{ background:'var(--bg2)', borderTop:'1px solid var(--border)',
        padding:'1.25rem 2rem', textAlign:'center' }}>
        <p style={{ fontSize:'12px', color:'var(--muted)' }}>
          PTB Science Lab · Punjab Board Class 9 · Built for Pakistani students
        </p>
      </div>
    </div>
  )
}
