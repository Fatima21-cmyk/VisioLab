import { useState, useEffect, useRef } from 'react'
import { ChemShell, DarkPanel, Slider, InfoChip } from './_shared'

// Interactive gas-law particle simulation. Used for both Boyle's Law
// (constant T, change V → P) and Charles's Law (constant P, change T → V).
// Particles speed scales with √T; collision rate scales with N/V.

const PARTICLE_COUNT = 30

function rand(seed) { return ((seed * 9301 + 49297) % 233280) / 233280 }

const VARIANT = {
  boyle: {
    title: "Boyle's Law",
    subtitle: "At constant temperature, the volume of a fixed mass of gas is inversely proportional to its pressure. Change the volume slider — watch how the particles compress and how often they hit the walls (which is what produces pressure).",
    equation: 'P₁V₁ = P₂V₂   (T constant)',
    type: 'Boyle’s Law',
    primary: 'volume',  // user controls this
    locked: 'temperature',
    tags: [['Gas Laws','#2c60a0'],['Class 9 Ch.5','#1a6030'],['Inverse','#5040a0']],
    procedure:[
      { step:1, emoji:'🧪', title:'Trap a fixed amount of gas', text:'Imagine a sealed cylinder fitted with a movable piston. The amount of gas (n) and temperature (T) are held constant.' },
      { step:2, emoji:'⚙️', title:'Push the piston in', text:'Halving the volume doubles the pressure — particles hit the walls twice as often per second.' },
      { step:3, emoji:'📈', title:'Plot P vs V', text:'A curve (rectangular hyperbola). On axes of P vs 1/V you get a straight line through the origin.' },
      { step:4, emoji:'✅', title:'Application', text:'Why a syringe works, why scuba divers must exhale on the way up (gas in lungs expands as external pressure drops).' },
    ],
  },
  charles: {
    title: "Charles's Law",
    subtitle: "At constant pressure, the volume of a fixed mass of gas is directly proportional to its absolute temperature (in Kelvin). Heat the gas and the particles speed up — the piston rises to keep pressure constant.",
    equation: 'V₁/T₁ = V₂/T₂   (P constant)',
    type: 'Charles’s Law',
    primary: 'temperature',
    locked: 'pressure',
    tags: [['Gas Laws','#2c60a0'],['Class 9 Ch.5','#1a6030'],['Direct','#a07030']],
    procedure:[
      { step:1, emoji:'🧪', title:'Fixed pressure', text:'Use a flask sealed with a movable piston that floats on a fixed external pressure (e.g. atmosphere).' },
      { step:2, emoji:'🔥', title:'Heat the gas', text:'Particles move faster (KE ∝ T). To keep the pressure unchanged the piston rises — V increases.' },
      { step:3, emoji:'📈', title:'Plot V vs T (in Kelvin)', text:'A straight line through the origin. Extrapolating to V = 0 gives 0 K (−273°C) — absolute zero.' },
      { step:4, emoji:'✅', title:'Why Kelvin?', text:'Because Charles’s Law works only on the absolute scale; a hot-air balloon rises because heated gas expands and becomes less dense.' },
    ],
  },
}

export default function GasLawLab({ law = 'boyle' }) {
  const v = VARIANT[law]
  const [vol,  setVol]  = useState(50)    // 20..100 (% of max)
  const [temp, setTemp] = useState(300)   // 100..600 K

  const [particles, setParticles] = useState(() => initParticles())
  const [hitsPerSec, setHitsPerSec] = useState(0)
  const hitCounter = useRef(0)
  const lastHitT = useRef(performance.now())
  const rafRef = useRef(null)

  function initParticles() {
    return Array.from({ length: PARTICLE_COUNT }).map((_, i) => ({
      id: i,
      x: 50 + rand(i * 1.7) * 200,
      y: 80 + rand(i * 2.3) * 180,
      vx: (rand(i * 3.1) - 0.5) * 4,
      vy: (rand(i * 4.7) - 0.5) * 4,
    }))
  }

  // Container dimensions depend on volume slider
  const CONT_X      = 80
  const CONT_TOP    = 60
  const CONT_BOTTOM = 290
  const CONT_W      = 120 + (vol / 100) * 240   // 144 .. 360 px
  const CONT_R      = CONT_X + CONT_W

  // Particle speed scales with √T
  const speedFactor = Math.sqrt(temp / 300)

  useEffect(() => {
    let last = performance.now()
    const step = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      let hits = 0
      setParticles(prev => prev.map(p => {
        let nx = p.x + p.vx * speedFactor * dt * 60
        let ny = p.y + p.vy * speedFactor * dt * 60
        let vx = p.vx, vy = p.vy
        if (nx < CONT_X + 4)      { nx = CONT_X + 4;      vx = -vx; hits++ }
        if (nx > CONT_R - 4)      { nx = CONT_R - 4;      vx = -vx; hits++ }
        if (ny < CONT_TOP + 4)    { ny = CONT_TOP + 4;    vy = -vy; hits++ }
        if (ny > CONT_BOTTOM - 4) { ny = CONT_BOTTOM - 4; vy = -vy; hits++ }
        return { ...p, x: nx, y: ny, vx, vy }
      }))
      hitCounter.current += hits
      if (now - lastHitT.current > 250) {
        const elapsed = (now - lastHitT.current) / 1000
        setHitsPerSec(Math.round(hitCounter.current / elapsed))
        hitCounter.current = 0
        lastHitT.current = now
      }
      rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [speedFactor, vol])

  // Clamp particles when volume shrinks
  useEffect(() => {
    setParticles(prev => prev.map(p => ({
      ...p,
      x: Math.min(CONT_R - 4, Math.max(CONT_X + 4, p.x)),
    })))
  }, [vol])

  // Computed pressure (PV = nRT, n constant). Use volume = vol; T = temp.
  // Reference: P_ref = 1 atm at vol=50, T=300
  const computedP = (300 / 50) * (temp / temp / 1) * 0   // placeholder
  const P = (50 * 300) / (vol * temp) * (temp)           // unused branch
  // simpler: P = constant × T / V   →  P_ref = 1 when T=300, V=50
  const Pratio = (temp / 300) * (50 / vol)

  // Computed volume for Charles's view (we still let user set vol but show
  // what V would be if pressure held constant)
  const Vratio = (temp / 300)

  return (
    <ChemShell title={v.title} subtitle={v.subtitle} type={v.type}
      equation={v.equation} tags={v.tags} procedure={v.procedure}>
      <DarkPanel padding="0">
        <div style={{ background:'#242220', borderBottom:'1px solid #3a3430', padding:'0.75rem 1.25rem',
          display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'8px' }}>
          <h3 style={{ fontSize:'0.9rem', fontWeight:600, color:'#e8dfd0' }}>
            🧪 Gas Particle Simulator
          </h3>
          <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
            <InfoChip color="#88aaff">P/P₀ = {Pratio.toFixed(2)}</InfoChip>
            <InfoChip color="#ff8866">Wall hits/s ≈ {hitsPerSec}</InfoChip>
          </div>
        </div>
        <div style={{ padding:'1.25rem' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 240px', gap:'1.25rem',
            alignItems:'start' }}>
            <svg viewBox="0 0 500 320" style={{ width:'100%', height:'auto', maxHeight:'380px',
              background:'#15130f', borderRadius:'10px' }}>
              {/* Container body */}
              <rect x={CONT_X} y={CONT_TOP} width={CONT_W} height={CONT_BOTTOM - CONT_TOP}
                fill="rgba(80,140,160,0.05)" stroke="rgba(255,255,255,0.5)" strokeWidth="2" rx="3"
                style={{ transition:'width 0.3s ease' }} />
              {/* Piston (right wall) */}
              <rect x={CONT_R} y={CONT_TOP - 5} width="14" height={CONT_BOTTOM - CONT_TOP + 10}
                fill="#5a4a38" stroke="#9a8a7a" strokeWidth="1" rx="2"
                style={{ transition:'x 0.3s' }} />
              {/* Piston handle */}
              <rect x={CONT_R + 14} y={CONT_TOP + 80} width="60" height="14" rx="3" fill="#5a4a38" />
              <text x={CONT_R + 44} y={CONT_TOP + 90} textAnchor="middle" fontSize="9" fill="#c8b090"
                fontWeight="700">PISTON</text>

              {/* Volume scale on bottom */}
              <line x1={CONT_X} y1={CONT_BOTTOM + 16} x2={CONT_R} y2={CONT_BOTTOM + 16}
                stroke="#9a8a7a" strokeWidth="1" markerEnd="url(#arr)" markerStart="url(#arr)" />
              <defs>
                <marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6" fill="#9a8a7a" />
                </marker>
              </defs>
              <text x={(CONT_X + CONT_R) / 2} y={CONT_BOTTOM + 30} textAnchor="middle"
                fontSize="11" fill="#c8b090" fontWeight="600">
                V = {vol}
              </text>

              {/* Heat (only show in Charles's mode if T high) */}
              {law === 'charles' && temp > 320 && (
                <g>
                  {[0,1,2,3].map(i => (
                    <path key={i} d={`M ${CONT_X + 30 + i*80} ${CONT_BOTTOM + 6}
                      q -3 -8 0 -16 q 3 -8 0 -16`}
                      fill="none" stroke="#ff8866" strokeWidth="2" opacity="0.6" />
                  ))}
                </g>
              )}

              {/* Particles */}
              {particles.map(p => (
                <circle key={p.id} cx={p.x} cy={p.y} r="4"
                  fill={law === 'charles' && temp > 400 ? '#ff8866' : '#88aaff'} />
              ))}
            </svg>

            <div>
              <div style={{ background:'#1c1a18', border:'1px solid #3a3430', borderRadius:'10px',
                padding:'12px', marginBottom:'10px' }}>
                <div style={{ fontSize:'10px', color:'#9a8a7a', letterSpacing:'1px',
                  marginBottom:'8px' }}>STUDENT CONTROLS</div>
                {law === 'boyle' ? (
                  <>
                    <Slider label="Volume" value={vol} min={20} max={100}
                      unit="(rel. units)" onChange={setVol} color="#88aaff" />
                    <div style={{ fontSize:'10px', color:'#7a6a5e', marginTop:'4px',
                      lineHeight:1.4 }}>
                      Temperature held constant at {temp} K.
                    </div>
                  </>
                ) : (
                  <>
                    <Slider label="Temperature" value={temp} min={100} max={600} step={10}
                      unit="K" onChange={setTemp} color="#ff8866" />
                    <div style={{ fontSize:'10px', color:'#7a6a5e', marginTop:'4px',
                      lineHeight:1.4 }}>
                      Pressure held constant. Predicted V/V₀ = {Vratio.toFixed(2)}
                    </div>
                  </>
                )}
              </div>

              {/* Live readouts */}
              <div style={{ background:'#242220', border:'1px solid #3a3430', borderRadius:'8px',
                padding:'10px 12px' }}>
                <div style={{ fontSize:'10px', color:'#9a8a7a', marginBottom:'4px' }}>EQUATION</div>
                <div style={{ fontFamily:'var(--mono)', fontSize:'12px', color:'#c8b8f0',
                  lineHeight:1.6 }}>
                  PV = nRT
                  <br/>P/P₀ = (T/T₀)(V₀/V) = <span style={{ color:'#88aaff' }}>{Pratio.toFixed(2)}</span>
                </div>
              </div>

              <div style={{ marginTop:'10px', fontSize:'10px', color:'#9a8a7a', lineHeight:1.5 }}>
                The particles' speed grows with √T. Shrinking the volume packs them closer
                so wall collisions per second (the molecular origin of pressure) increase.
              </div>
            </div>
          </div>
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
