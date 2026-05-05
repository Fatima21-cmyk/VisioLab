import { useState, useEffect, useRef } from 'react'
import { ChemShell, DarkPanel, ControlBar, StageBar, InfoChip } from './_shared'

// Discrete-ion mixing precipitation: Ag⁺ and Cl⁻ ions move randomly,
// collide, and form falling AgCl crystals that settle at the bottom.
// Spectator ions (Na⁺, NO₃⁻) remain dissolved.

const AREA = { x: 60, y: 80, w: 480, h: 240 }

function rand(seed, mod = 1000) { return ((seed * 9301 + 49297) % 233280) / 233280 * mod }

export default function PrecipitationLab() {
  const [running, setRunning] = useState(false)
  const [t, setT]             = useState(0)        // overall elapsed s
  const [particles, setParticles] = useState(() => initialParticles())
  const [crystals,  setCrystals]  = useState([])   // settled AgCl
  const rafRef = useRef(null)

  function initialParticles() {
    const p = []
    // Ag+ on the left side
    for (let i = 0; i < 12; i++) {
      p.push({ id:'ag'+i, kind:'Ag', x: AREA.x + 20 + rand(i*1.7) * 200,
        y: AREA.y + 20 + rand(i*2.3, 200), vx: 0.5+rand(i*3.1, 0.8), vy: rand(i*4.1, 1)-0.5 })
    }
    // Cl- on the right side
    for (let i = 0; i < 12; i++) {
      p.push({ id:'cl'+i, kind:'Cl', x: AREA.x + 260 + rand(i*1.5) * 200,
        y: AREA.y + 20 + rand(i*2.7, 200), vx: -(0.5+rand(i*3.5, 0.8)), vy: rand(i*4.3, 1)-0.5 })
    }
    // Spectator ions
    for (let i = 0; i < 8; i++) {
      p.push({ id:'na'+i, kind:'Na', x: AREA.x + rand(i*1.9, AREA.w),
        y: AREA.y + rand(i*2.9, AREA.h), vx:rand(i*5.1, 0.6)-0.3, vy:rand(i*6.1, 0.6)-0.3 })
      p.push({ id:'no3'+i, kind:'NO3', x: AREA.x + rand(i*2.1, AREA.w),
        y: AREA.y + rand(i*3.1, AREA.h), vx:rand(i*5.7, 0.6)-0.3, vy:rand(i*6.7, 0.6)-0.3 })
    }
    return p
  }

  useEffect(() => {
    if (!running) return
    let last = performance.now()
    const step = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      setT(prev => prev + dt)

      setParticles(prev => {
        const next = []
        const removed = new Set()
        // Move all
        for (const p of prev) {
          let nx = p.x + p.vx * dt * 60
          let ny = p.y + p.vy * dt * 60
          let vx = p.vx, vy = p.vy
          if (nx < AREA.x + 6)          { nx = AREA.x + 6;          vx = -vx }
          if (nx > AREA.x + AREA.w - 6) { nx = AREA.x + AREA.w - 6; vx = -vx }
          if (ny < AREA.y + 6)          { ny = AREA.y + 6;          vy = -vy }
          if (ny > AREA.y + AREA.h - 6) { ny = AREA.y + AREA.h - 6; vy = -vy }
          next.push({ ...p, x:nx, y:ny, vx, vy })
        }
        // Detect Ag–Cl collisions → crystal forms at midpoint
        const newCrystals = []
        for (let i = 0; i < next.length; i++) {
          if (removed.has(i) || next[i].kind !== 'Ag') continue
          for (let j = 0; j < next.length; j++) {
            if (removed.has(j) || next[j].kind !== 'Cl') continue
            const dx = next[i].x - next[j].x
            const dy = next[i].y - next[j].y
            if (dx*dx + dy*dy < 200) {
              removed.add(i); removed.add(j)
              newCrystals.push({
                id: `cr_${i}_${j}_${performance.now()}`,
                x: (next[i].x + next[j].x) / 2,
                y: (next[i].y + next[j].y) / 2,
                vy: 0.2,
                settled: false,
              })
              break
            }
          }
        }
        if (newCrystals.length) {
          setCrystals(c => [...c, ...newCrystals])
        }
        return next.filter((_, i) => !removed.has(i))
      })

      // Settle crystals (gravity)
      setCrystals(prev => prev.map(c => {
        if (c.settled) return c
        const ny = c.y + c.vy * dt * 60
        const floor = AREA.y + AREA.h - 6 - (Math.abs(c.x * 13) % 4)
        if (ny >= floor) return { ...c, y: floor, settled: true }
        return { ...c, y: ny, vy: c.vy + dt * 1.6 }
      }))

      rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [running])

  const start = () => setRunning(true)
  const reset = () => { setRunning(false); setT(0); setParticles(initialParticles()); setCrystals([]) }

  const agLeft = particles.filter(p => p.kind === 'Ag').length
  const clLeft = particles.filter(p => p.kind === 'Cl').length
  const reacted = 12 - Math.min(agLeft, clLeft)

  const stages = ['Two clear solutions','Mix — ions diffuse','Ag⁺ + Cl⁻ collide','AgCl precipitate forms','Settled — clear NaNO₃ above']
  const stageIdx = !running && t === 0 ? 0
                 : reacted === 0 ? 1
                 : reacted < 8 ? 2
                 : crystals.some(c => !c.settled) ? 3 : 4

  const colors = {
    Ag: '#dddddd', Cl: '#88dd66', Na: '#ffcc55', NO3: '#aa88ff',
  }
  const labels = {
    Ag: 'Ag⁺', Cl: 'Cl⁻', Na: 'Na⁺', NO3: 'NO₃⁻',
  }

  return (
    <ChemShell title="Precipitation: AgNO₃ + NaCl"
      subtitle="Two clear solutions are mixed. Ag⁺ ions and Cl⁻ ions diffuse, collide, and form an insoluble white solid (AgCl) that settles. The Na⁺ and NO₃⁻ remain in solution as spectator ions — this is the classic test for chloride."
      type="Double Displacement (Precipitation)"
      equation="AgNO₃(aq) + NaCl(aq) → AgCl(s)↓ + NaNO₃(aq)"
      tags={[['Precipitation','#5040a0'],['Class 9 Ch.8','#1a6030'],['Test for Cl⁻','#a03030']]}
      procedure={[
        { step:1, emoji:'🧪', title:'Make both solutions', text:'Prepare 0.1 M AgNO₃ and 0.1 M NaCl in separate test tubes. Both are colourless.' },
        { step:2, emoji:'⚠️', title:'Handle AgNO₃ carefully', text:'Silver nitrate stains skin and clothes. Use gloves. Store in a dark bottle (light-sensitive).' },
        { step:3, emoji:'💧', title:'Mix the two solutions', text:'Pour them together. A white precipitate forms instantly — silver chloride is insoluble in water.' },
        { step:4, emoji:'🤍', title:'Let it settle', text:'AgCl is curdy white. The supernatant solution is clear NaNO₃, which is fully soluble.' },
        { step:5, emoji:'🌞', title:'Light test', text:'Leave AgCl in sunlight — it darkens to grey/black as it photo-decomposes to silver metal (the basis of black-and-white photography).' },
        { step:6, emoji:'✅', title:'Net ionic equation', text:'Ag⁺(aq) + Cl⁻(aq) → AgCl(s). Na⁺ and NO₃⁻ are spectator ions and not part of the reaction.' },
      ]}>
      <DarkPanel padding="0">
        <ControlBar onStart={start} onReset={reset} running={running} extra={
          <>
            <InfoChip color="#888">Crystals: {crystals.length}</InfoChip>
            <InfoChip color="#5aa05e">Reacted pairs: {reacted}/12</InfoChip>
          </>
        } />
        <div style={{ padding:'1.25rem' }}>
          <svg viewBox="0 0 600 360" style={{ width:'100%', height:'auto', maxHeight:'420px',
            background:'#15130f', borderRadius:'10px' }}>
            {/* Reaction container */}
            <rect x={AREA.x - 4} y={AREA.y - 4} width={AREA.w + 8} height={AREA.h + 8}
              fill="rgba(180,200,230,0.06)" stroke="rgba(255,255,255,0.4)" strokeWidth="2" rx="6" />
            <text x={AREA.x + AREA.w/2} y={AREA.y - 12} textAnchor="middle"
              fill="#9a8a7a" fontSize="11">Reaction Mixture</text>

            {/* Particles */}
            {particles.map(p => (
              <g key={p.id}>
                <circle cx={p.x} cy={p.y} r="9" fill={colors[p.kind]} opacity="0.25" />
                <text x={p.x} y={p.y + 3} textAnchor="middle"
                  fontSize={p.kind === 'NO3' ? 7 : 8}
                  fontWeight="700" fill={colors[p.kind]}>
                  {labels[p.kind]}
                </text>
              </g>
            ))}

            {/* Crystals (AgCl) */}
            {crystals.map(c => (
              <g key={c.id}>
                <rect x={c.x - 4} y={c.y - 4} width="8" height="8"
                  fill="#fafafa" stroke="#aaa" strokeWidth="0.5" rx="1" />
              </g>
            ))}

            {/* Source labels */}
            <text x="80" y="55" fill="#dddddd" fontSize="11" fontWeight="700">AgNO₃ side</text>
            <text x="500" y="55" fill="#88dd66" fontSize="11" fontWeight="700">NaCl side</text>

            {/* Legend */}
            <g transform="translate(60 340)">
              {Object.entries(labels).map(([k, lbl], i) => (
                <g key={k} transform={`translate(${i * 110} 0)`}>
                  <circle cx="6" cy="6" r="5" fill={colors[k]} opacity="0.4" />
                  <text x="16" y="9" fontSize="10" fill="#9a8a7a">{lbl}</text>
                </g>
              ))}
              <g transform={`translate(${4 * 110} 0)`}>
                <rect x="2" y="2" width="8" height="8" fill="#fafafa" />
                <text x="16" y="9" fontSize="10" fill="#9a8a7a">AgCl(s)</text>
              </g>
            </g>
          </svg>

          <div style={{ background:'#242220', border:'1px solid #3a3430', borderRadius:'8px',
            padding:'12px', marginTop:'1rem', fontSize:'12px', color:'#c8b090', lineHeight:1.6 }}>
            <strong style={{ color:'#7060a8' }}>Why does AgCl precipitate?</strong>{' '}
            Solubility product Ksp(AgCl) = 1.8 × 10⁻¹⁰ — extremely small. As soon as
            [Ag⁺][Cl⁻] exceeds Ksp, AgCl crashes out of solution. Na⁺ and NO₃⁻ have
            no insoluble combinations here, so they stay dissolved as spectators.
          </div>

          <StageBar stages={stages} current={stageIdx} />
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
