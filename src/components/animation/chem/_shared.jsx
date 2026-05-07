// Shared building blocks for chemistry topic animations.
// Each topic-specific component renders its own scene + controls;
// these helpers handle the surrounding cards, badges, and styling.

import { useState } from 'react'

export function ChemShell({ title, subtitle, equation, tags, type, children, procedure }) {
  const [tab, setTab] = useState('demo')
  return (
    <div className="fade-up">
      <div style={{ background:'linear-gradient(135deg,rgba(160,48,48,0.05),rgba(200,120,50,0.03))',
        border:'1.5px solid var(--border)', borderRadius:'16px', padding:'1.5rem 2rem', marginBottom:'1.5rem' }}>
        <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between',
          flexWrap:'wrap', gap:'10px', marginBottom:'10px' }}>
          <h2 style={{ fontSize:'1.3rem', fontWeight:700 }}>⚗️ {title}</h2>
          {type && (
            <span style={{ fontSize:'11px', color:'#5040a0', background:'rgba(80,64,160,0.08)',
              border:'1px solid rgba(80,64,160,0.2)', padding:'3px 10px', borderRadius:'20px', fontWeight:600 }}>
              {type}
            </span>
          )}
        </div>
        {subtitle && (
          <p style={{ color:'var(--muted)', fontSize:'0.88rem', lineHeight:1.6, maxWidth:'600px', marginBottom:'1rem' }}>
            {subtitle}
          </p>
        )}
        {tags && tags.length > 0 && (
          <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
            {tags.map(([t, c]) => (
              <span key={t} style={{ fontSize:'11px', padding:'3px 10px', borderRadius:'20px', fontWeight:600,
                color:c, border:`1px solid ${c}40`, background:`${c}10` }}>{t}</span>
            ))}
          </div>
        )}
      </div>

      <div style={{ background:'var(--card)', border:'1.5px solid var(--border)', borderRadius:'12px', overflow:'hidden' }}>
        <div style={{ display:'flex', borderBottom:'1px solid var(--border)' }}>
          {[['demo','🧪 Live Demo'], ['procedure','📋 Procedure']].map(([id, lbl]) => (
            <button key={id} onClick={() => setTab(id)}
              style={{ padding:'0.75rem 1.1rem', background:'none', border:'none', cursor:'pointer',
                fontFamily:'var(--font)', fontSize:'0.82rem', fontWeight:500,
                color: tab===id ? 'var(--text)' : 'var(--muted)',
                borderBottom: tab===id ? '2px solid #a03030' : '2px solid transparent',
                transition:'all 0.2s' }}>{lbl}</button>
          ))}
        </div>

        <div style={{ padding:'1.25rem' }}>
          {tab === 'demo' && (
            <>
              {equation && <EquationCard equation={equation} />}
              {children}
            </>
          )}
          {tab === 'procedure' && procedure && <ProcedureList steps={procedure} />}
        </div>
      </div>
    </div>
  )
}

export function EquationCard({ equation }) {
  return (
    <div style={{ background:'#1c1a18', border:'1px solid #3a3430', borderLeft:'3px solid #7060a8',
      borderRadius:'10px', padding:'1rem 1.25rem', marginBottom:'1.25rem' }}>
      <div style={{ fontSize:'11px', color:'#9a8a7a', letterSpacing:'1px', marginBottom:'6px' }}>EQUATION</div>
      <div style={{ fontFamily:'var(--mono)', fontSize:'0.95rem', color:'#c8b8f0' }}>{equation}</div>
    </div>
  )
}

export function ProcedureList({ steps }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
      {steps.map((p, i) => (
        <div key={i} style={{ display:'flex', gap:'14px', alignItems:'flex-start',
          background:'var(--bg2)', border:'1.5px solid var(--border)', borderRadius:'12px', padding:'14px 16px' }}>
          <div style={{ minWidth:'34px', height:'34px', borderRadius:'50%', background:'var(--card)',
            border:'1.5px solid var(--border2)', display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:'12px', fontWeight:700, color:'var(--muted)', flexShrink:0 }}>{p.step ?? i+1}</div>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:'0.9rem', fontWeight:600, color:'var(--text)', marginBottom:'4px' }}>
              {p.emoji && <span style={{ marginRight:'6px' }}>{p.emoji}</span>}{p.title}
            </div>
            <div style={{ fontSize:'0.82rem', color:'var(--muted)', lineHeight:1.6 }}>{p.text}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

export function StageBar({ stages, current }) {
  return (
    <div style={{ display:'flex', gap:'6px', flexWrap:'wrap', justifyContent:'center', marginTop:'1rem' }}>
      {stages.map((label, i) => (
        <div key={i} style={{ padding:'5px 12px', borderRadius:'20px', fontSize:'11px', fontWeight:600,
          background: i <= current ? 'rgba(80,140,80,0.15)' : 'rgba(120,110,100,0.08)',
          color: i <= current ? '#2a6a2e' : '#9a8a7a',
          border:`1px solid ${i <= current ? 'rgba(80,140,80,0.3)' : 'rgba(120,110,100,0.2)'}`,
          transform: i === current ? 'scale(1.06)' : 'scale(1)',
          transition:'all 0.4s' }}>
          {i+1}. {label}
        </div>
      ))}
    </div>
  )
}

export function ControlBar({ onStart, onStop, onReset, running, extra }) {
  return (
    <div style={{ background:'#242220', borderBottom:'1px solid #3a3430', padding:'0.9rem 1.25rem',
      display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'8px' }}>
      <h3 style={{ fontSize:'0.9rem', fontWeight:600, color:'#e8dfd0' }}>🧪 Reaction Chamber</h3>
      <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
        {onStart && (
          <button className="btn primary" onClick={onStart} disabled={running}
            style={{ fontSize:'0.8rem', padding:'6px 14px' }}>▶ Start</button>
        )}
        {onStop && (
          <button className="btn" onClick={onStop} disabled={running === false}
            style={{ fontSize:'0.8rem', padding:'6px 14px', color:'#e6a070', borderColor:'#7a4a30' }}>⏹ Stop</button>
        )}
        {onReset && (
          <button className="btn" onClick={onReset}
            style={{ fontSize:'0.8rem', padding:'6px 14px', color:'#c8b090', borderColor:'#5a4a38' }}>↺ Reset</button>
        )}
        {extra}
      </div>
    </div>
  )
}

export function DarkPanel({ children, padding = '1.5rem' }) {
  return (
    <div style={{ background:'#1c1a18', border:'1.5px solid #3a3430', borderRadius:'14px', overflow:'hidden' }}>
      <div style={{ padding }}>{children}</div>
    </div>
  )
}

export function Slider({ label, value, min, max, step = 1, unit, onChange, color = '#a07030' }) {
  return (
    <div style={{ marginBottom:'10px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', fontSize:'12px', marginBottom:'5px' }}>
        <span style={{ color:'#c8b090', fontWeight:600 }}>{label}</span>
        <span style={{ color, fontFamily:'var(--mono)' }}>{value}{unit ? ' ' + unit : ''}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{ width:'100%', accentColor: color }} />
    </div>
  )
}

export function InfoChip({ children, color = '#a07030' }) {
  return (
    <span style={{ fontSize:'11px', padding:'4px 10px', borderRadius:'20px', fontWeight:600,
      color, border:`1px solid ${color}40`, background:`${color}12` }}>{children}</span>
  )
}
