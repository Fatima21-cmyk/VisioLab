import { useEffect, useRef, useState } from 'react'
import { ChemShell, DarkPanel, ControlBar, InfoChip, Slider } from './_shared'

// Thomson (1897) plum-pudding model + cathode-ray tube.
// Two synchronised scenes:
//   (a) A discharge tube: cathode rays leave the cathode, get bent by
//       a vertical electric field, and strike the screen above its
//       centre — proving they are negatively charged.
//   (b) The plum-pudding atom: a uniform sphere of positive charge
//       with electrons embedded throughout it.

export default function ThomsonModelLab() {
  const [running, setRunning] = useState(false)
  const [field,   setField]   = useState(40)   // 0..100 deflection field strength
  const [tick,    setTick]    = useState(0)
  const [particles, setParticles] = useState([])
  const rafRef = useRef(null)
  const lastSpawn = useRef(0)

  useEffect(() => {
    let last = performance.now()
    const loop = (now) => {
      const dt = (now - last) / 1000
      last = now
      setTick(t => t + dt)
      if (running) {
        if (now - lastSpawn.current > 110) {
          lastSpawn.current = now
          setParticles(prev => [...prev, {
            id: now + Math.random(),
            x: 30, y: 110 + (Math.random() - 0.5) * 8,
            vx: 110, vy: 0, life: 0,
          }])
        }
      }
      // advance particles
      setParticles(prev => prev
        .map(p => {
          // Electric field deflects negative particle UPWARD (toward + plate above)
          const ay = -field * 1.4
          return { ...p, x: p.x + p.vx * dt, y: p.y + p.vy * dt + 0.5 * ay * dt * dt,
                        vy: p.vy + ay * dt, life: p.life + dt }
        })
        .filter(p => p.x < 360 && p.y > 10 && p.y < 220 && p.life < 4))
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [running, field])

  function start() { setRunning(true) }
  function stop()  { setRunning(false) }
  function reset() { setRunning(false); setParticles([]); }

  // Plum-pudding electrons jiggle gently
  const PUDDING_R = 70
  const pCx = 540, pCy = 140
  const electrons = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2 + tick * 0.3
    const r = PUDDING_R * 0.32 + Math.sin(tick * 1.3 + i) * 8
    const sub = Math.sin(tick * 0.9 + i * 1.7) * 6
    return {
      x: pCx + Math.cos(a + sub * 0.05) * r * (0.5 + 0.5 * Math.cos(i)),
      y: pCy + Math.sin(a + sub * 0.05) * r * (0.5 + 0.5 * Math.sin(i)),
    }
  })

  return (
    <ChemShell title="Thomson — Discovery of the Electron"
      subtitle="In a discharge tube the cathode rays are deflected by an electric field — they must carry negative charge. Thomson's plum-pudding model: a sphere of uniform positive charge with negative electrons embedded inside it."
      type="Atomic Structure"
      equation="e / m  ≈  1.76 × 10¹¹ C/kg     (same value for every gas → universal particle)"
      tags={[['Thomson 1897','#5040a0'],['Cathode Rays','#a07030'],['Plum Pudding','#1a6030']]}
      procedure={[
        { step:1, emoji:'🔌', title:'Apply high voltage', text:'A low-pressure gas inside the tube glows; a beam streams from the cathode (−) toward the anode (+).' },
        { step:2, emoji:'⚡', title:'Add an electric field', text:'Use the slider to charge the deflection plates. The beam bends toward the + plate — proving it is negative.' },
        { step:3, emoji:'⚖️', title:'Measure e/m', text:'From the bending Thomson computed e/m ≈ 1.76 × 10¹¹ C/kg — the same for every gas.' },
        { step:4, emoji:'🍮', title:'Plum-pudding atom', text:'Atom = positive sphere with electrons embedded inside, like raisins in pudding (right side of the screen).' },
      ]}>
      <DarkPanel padding="0">
        <ControlBar onStart={start} onStop={stop} onReset={reset} running={running} />
        <div style={{ padding:'1.25rem' }}>
          <div style={{ marginBottom:'10px' }}>
            <Slider label="Deflection field strength" value={field} min={0} max={100} step={5}
              unit="%" onChange={setField} color="#c8b8f0" />
          </div>
          <svg viewBox="0 0 660 240" style={{ width:'100%', height:'auto', maxHeight:'360px',
            background:'#0e0d0a', borderRadius:'10px' }}>

            {/* ── Discharge tube ── */}
            <rect x="20" y="60" width="340" height="120" rx="10"
              fill="rgba(120,180,220,0.06)" stroke="#3a4a55" strokeWidth="1.5" />
            {/* cathode (−) */}
            <rect x="22" y="100" width="14" height="40" fill="#a08060" />
            <text x="29" y="92" textAnchor="middle" fontSize="11" fill="#e6a070" fontWeight="700">−</text>
            <text x="29" y="158" textAnchor="middle" fontSize="9"  fill="#9a8a7a">cathode</text>
            {/* anode (+) */}
            <rect x="346" y="100" width="14" height="40" fill="#6080a8" />
            <text x="353" y="92" textAnchor="middle" fontSize="11" fill="#88c8ff" fontWeight="700">+</text>
            <text x="353" y="158" textAnchor="middle" fontSize="9" fill="#9a8a7a">anode</text>

            {/* Deflection plates */}
            <rect x="160" y="74"  width="80" height="6" fill="#88c8ff"
              opacity={0.3 + field/200} />
            <rect x="160" y="160" width="80" height="6" fill="#e6a070"
              opacity={0.3 + field/200} />
            <text x="200" y="70" textAnchor="middle" fontSize="9" fill="#88c8ff">+ plate</text>
            <text x="200" y="178" textAnchor="middle" fontSize="9" fill="#e6a070">− plate</text>

            {/* Particles */}
            {particles.map(p => (
              <g key={p.id}>
                <circle cx={p.x} cy={p.y} r="3.2" fill="#88aaff" />
                <circle cx={p.x - 6} cy={p.y - p.vy * 0.02} r="2" fill="#88aaff" opacity="0.5" />
                <circle cx={p.x - 12} cy={p.y - p.vy * 0.04} r="1.2" fill="#88aaff" opacity="0.25" />
              </g>
            ))}

            {/* Glow on impact point on right wall */}
            <line x1="358" y1="60" x2="358" y2="180" stroke="#88aaff"
              strokeWidth="2" opacity={running ? 0.45 : 0.15} />

            <text x="190" y="200" textAnchor="middle" fontSize="10" fill="#9a8a7a">
              CATHODE-RAY TUBE — beam bends toward + plate ⇒ rays are negative
            </text>

            {/* ── Plum-pudding atom ── */}
            <defs>
              <radialGradient id="thomson-pudding" cx="40%" cy="35%">
                <stop offset="0%"   stopColor="#ffd0a0" stopOpacity="0.95"/>
                <stop offset="70%"  stopColor="#e0925a" stopOpacity="0.85"/>
                <stop offset="100%" stopColor="#704020" stopOpacity="0.6"/>
              </radialGradient>
            </defs>
            <circle cx={pCx} cy={pCy} r={PUDDING_R} fill="url(#thomson-pudding)"
              stroke="#a06030" strokeWidth="1.5" />
            <text x={pCx} y={pCy - PUDDING_R - 8} textAnchor="middle" fontSize="11"
              fill="#9a8a7a" letterSpacing="1">PLUM-PUDDING ATOM</text>
            <text x={pCx} y={pCy + PUDDING_R + 18} textAnchor="middle" fontSize="9"
              fill="#7a6a5e">positive sphere · electrons embedded throughout</text>
            {/* + signs scattered through the pudding */}
            {[[-30,-10],[20,-25],[35,15],[-15,30],[10,5],[-35,-30],[40,-5]].map(([dx,dy], i) => (
              <text key={i} x={pCx+dx} y={pCy+dy+3} textAnchor="middle" fontSize="11"
                fontWeight="700" fill="#a04818" opacity="0.7">+</text>
            ))}
            {/* electrons embedded */}
            {electrons.map((e, i) => (
              <g key={i}>
                <circle cx={e.x} cy={e.y} r="4.5" fill="#88aaff" stroke="#fff" strokeWidth="0.6" />
                <text x={e.x} y={e.y + 2} textAnchor="middle" fontSize="7"
                  fontWeight="700" fill="#fff">−</text>
              </g>
            ))}
          </svg>

          <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', marginTop:'1rem' }}>
            <InfoChip color="#88aaff">Electron (−)</InfoChip>
            <InfoChip color="#e0925a">Positive sphere (+)</InfoChip>
            <InfoChip color="#5040a0">e/m measured = 1.76 × 10¹¹ C/kg</InfoChip>
            <InfoChip color="#1a6030">{running ? '▶ Beam ON' : '⏹ Beam OFF'}</InfoChip>
          </div>
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
