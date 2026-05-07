import { useEffect, useRef, useState } from 'react'
import { ChemShell, DarkPanel, ControlBar, InfoChip, Slider } from './_shared'

// Rutherford (1911) — α-particle gold-foil scattering experiment.
// We fire α-particles (He²⁺) at a row of gold nuclei. A particle that
// passes far from any nucleus continues in a straight line; particles
// that come close are deflected; head-on collisions bounce back.
// Coulomb deflection: each frame add an inverse-square repulsion from
// every nucleus to each α-particle.

const NUCLEI = [
  { x:240, y:60  }, { x:240, y:120 }, { x:240, y:180 }, { x:240, y:240 },
  { x:280, y:90  }, { x:280, y:150 }, { x:280, y:210 },
  { x:320, y:60  }, { x:320, y:120 }, { x:320, y:180 }, { x:320, y:240 },
]
const KQ = 9000   // tunes the strength of the Coulomb deflection in pixels

export default function RutherfordModelLab() {
  const [running,   setRunning]   = useState(false)
  const [intensity, setIntensity] = useState(50)   // emitter rate
  const [particles, setParticles] = useState([])
  const [stats,     setStats]     = useState({ total:0, deflected:0, bounced:0 })
  const rafRef = useRef(null)
  const lastSpawn = useRef(0)

  useEffect(() => {
    let last = performance.now()
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now

      if (running) {
        const interval = 600 - intensity * 5    // ms between emissions
        if (now - lastSpawn.current > interval) {
          lastSpawn.current = now
          setParticles(prev => [...prev, {
            id: now + Math.random(),
            x: 20,
            y: 60 + Math.random() * 200,
            vx: 220, vy: 0,
            counted: false,
            life: 0,
          }])
          setStats(s => ({ ...s, total: s.total + 1 }))
        }
      }

      setParticles(prev => prev
        .map(p => {
          let ax = 0, ay = 0
          for (const n of NUCLEI) {
            const dx = p.x - n.x, dy = p.y - n.y
            const r2 = dx*dx + dy*dy + 25  // small softening
            const r  = Math.sqrt(r2)
            const f  = KQ / r2
            ax += f * dx / r
            ay += f * dy / r
          }
          const np = {
            ...p,
            vx: p.vx + ax * dt,
            vy: p.vy + ay * dt,
            x:  p.x + p.vx * dt,
            y:  p.y + p.vy * dt,
            life: p.life + dt,
          }
          // Tag for stats once
          if (!np.counted && np.life > 0.4) {
            const angle = Math.atan2(np.vy, np.vx) * 180 / Math.PI
            if (np.vx < 0) {
              setStats(s => ({ ...s, bounced: s.bounced + 1 }))
              np.counted = true
            } else if (Math.abs(angle) > 15) {
              setStats(s => ({ ...s, deflected: s.deflected + 1 }))
              np.counted = true
            }
          }
          return np
        })
        .filter(p => p.x > -40 && p.x < 560 && p.y > -40 && p.y < 320 && p.life < 6))
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [running, intensity])

  function start() { setRunning(true) }
  function stop()  { setRunning(false) }
  function reset() {
    setRunning(false)
    setParticles([])
    setStats({ total:0, deflected:0, bounced:0 })
  }

  return (
    <ChemShell title="Rutherford — α-Particle Gold-Foil Experiment"
      subtitle="α-particles fired at a thin gold foil. Most pass straight through (atom is mostly empty space); some are deflected (positive nucleus repels them); a few bounce back (head-on collision with a tiny dense nucleus)."
      type="Atomic Structure"
      equation="Most α  →  straight through      Few α  →  deflected      ~1 in 8000 α  →  bounced back"
      tags={[['Rutherford 1911','#5040a0'],['Nuclear Atom','#a07030'],['α-Scattering','#1a6030']]}
      procedure={[
        { step:1, emoji:'☢️', title:'Source', text:'A radioactive sample (Ra/Po) emits α-particles — He²⁺ nuclei moving fast.' },
        { step:2, emoji:'🟨', title:'Gold foil', text:'A foil only ~400 atoms thick is bombarded by the α-beam.' },
        { step:3, emoji:'👁️', title:'Detector screen', text:'A fluorescent screen flashes wherever an α-particle lands.' },
        { step:4, emoji:'➡️', title:'Most pass straight through', text:'Atom is mostly empty space — α flies past without coming close to any nucleus.' },
        { step:5, emoji:'↗️', title:'Some deflected', text:'A near miss: positive nucleus repels positive α at an angle.' },
        { step:6, emoji:'⬅️', title:'A few bounce back', text:'Head-on hit on the tiny dense nucleus — only possible if all positive charge & mass is concentrated in one point.' },
      ]}>
      <DarkPanel padding="0">
        <ControlBar onStart={start} onStop={stop} onReset={reset} running={running} />
        <div style={{ padding:'1.25rem' }}>
          <div style={{ marginBottom:'10px' }}>
            <Slider label="Beam intensity" value={intensity} min={10} max={100} step={5}
              unit="%" onChange={setIntensity} color="#88c8ff" />
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 220px', gap:'1.25rem',
            alignItems:'start' }}>
            <svg viewBox="0 0 540 300" style={{ width:'100%', height:'auto', maxHeight:'420px',
              background:'#0e0d0a', borderRadius:'10px' }}>
              {/* Source */}
              <rect x="6" y="120" width="14" height="60" rx="2" fill="#704030" />
              <text x="13" y="115" textAnchor="middle" fontSize="10" fill="#e6a070" fontWeight="700">α</text>
              <text x="13" y="195" textAnchor="middle" fontSize="8" fill="#9a8a7a">source</text>

              {/* Gold foil — vertical band */}
              <rect x="230" y="40" width="100" height="220" rx="4"
                fill="rgba(220,180,60,0.10)" stroke="rgba(220,180,60,0.35)" strokeWidth="1.2" />
              <text x="280" y="32" textAnchor="middle" fontSize="10" fill="#e0c060" letterSpacing="1">
                GOLD FOIL (Au)
              </text>

              {/* Nuclei */}
              {NUCLEI.map((n, i) => (
                <g key={i}>
                  <circle cx={n.x} cy={n.y} r="9" fill="#a03030" stroke="#ffaa55" strokeWidth="0.8" />
                  <circle cx={n.x} cy={n.y} r="14" fill="none" stroke="#a03030" strokeWidth="0.6" opacity="0.3" />
                </g>
              ))}

              {/* Screen */}
              <rect x="510" y="20" width="6" height="260" fill="#88c8ff" opacity="0.18" />
              <text x="513" y="14" textAnchor="middle" fontSize="9" fill="#88c8ff">screen</text>

              {/* Particles */}
              {particles.map(p => {
                const speed = Math.hypot(p.vx, p.vy)
                const tail  = 8 + Math.min(20, speed * 0.05)
                const ang   = Math.atan2(p.vy, p.vx)
                return (
                  <g key={p.id}>
                    <line x1={p.x - Math.cos(ang) * tail} y1={p.y - Math.sin(ang) * tail}
                      x2={p.x} y2={p.y} stroke="#ffd590" strokeWidth="1.4" opacity="0.55" />
                    <circle cx={p.x} cy={p.y} r="3" fill="#ffd590" stroke="#fff" strokeWidth="0.5" />
                  </g>
                )
              })}

              <text x="270" y="288" textAnchor="middle" fontSize="9" fill="#7a6a5e">
                Red = gold nucleus  ·  Yellow = α-particle (He²⁺, charge +2)
              </text>
            </svg>

            {/* Stats panel */}
            <div style={{ background:'#1c1a18', border:'1px solid #3a3430', borderRadius:'10px',
              padding:'12px' }}>
              <div style={{ fontSize:'10px', color:'#9a8a7a', letterSpacing:'1px', marginBottom:'8px' }}>
                LIVE COUNTS
              </div>
              {[
                ['Total fired', stats.total, '#88c8ff'],
                ['Straight through', Math.max(0, stats.total - stats.deflected - stats.bounced), '#88ee88'],
                ['Deflected', stats.deflected, '#ffd590'],
                ['Bounced back', stats.bounced, '#ee6655'],
              ].map(([lbl, v, c]) => (
                <div key={lbl} style={{ display:'flex', justifyContent:'space-between',
                  fontSize:'11px', fontFamily:'var(--mono)', padding:'3px 0', color:c }}>
                  <span>{lbl}</span><span style={{ fontWeight:700 }}>{v}</span>
                </div>
              ))}
              <hr style={{ border:'none', borderTop:'1px solid #3a3430', margin:'10px 0' }} />
              <div style={{ fontSize:'10px', color:'#9a8a7a', lineHeight:1.6 }}>
                Conclusion → atom is mostly <b style={{ color:'#88ee88' }}>empty space</b> with a tiny <b style={{ color:'#ee6655' }}>dense positive nucleus</b>.
              </div>
            </div>
          </div>

          <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', marginTop:'1rem' }}>
            <InfoChip color="#88c8ff">α charge = +2</InfoChip>
            <InfoChip color="#a03030">Au nucleus charge = +79</InfoChip>
            <InfoChip color="#5040a0">Coulomb repulsion ∝ 1/r²</InfoChip>
            <InfoChip color="#1a6030">{running ? '▶ Firing' : '⏹ Stopped'}</InfoChip>
          </div>
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
