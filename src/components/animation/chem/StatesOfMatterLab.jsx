import { useEffect, useRef, useState } from 'react'
import { ChemShell, DarkPanel, ControlBar, InfoChip, Slider } from './_shared'

// Kinetic Molecular Theory + state changes:
// Particles bounce inside a box. A temperature slider sets average
// kinetic energy. At low T particles cluster (solid), mid T they
// flow loosely (liquid), high T they fly (gas). Above the boiling
// threshold surface particles escape upward = evaporation/boiling.

const NPART = 60
const W = 460, H = 280

function init() {
  return Array.from({ length: NPART }, (_, i) => ({
    x: 30 + Math.random() * (W - 60),
    y: 60 + Math.random() * (H - 90),
    vx: (Math.random() - 0.5) * 60,
    vy: (Math.random() - 0.5) * 60,
    escaped: false,
  }))
}

export default function StatesOfMatterLab({ variant = 'kmt' }) {
  const [running,   setRunning]   = useState(true)
  const [temp,      setTemp]      = useState(300)   // Kelvin
  const [particles, setParticles] = useState(init)
  const rafRef = useRef(null)

  useEffect(() => {
    let last = performance.now()
    const loop = (now) => {
      const dt = Math.min(0.04, (now - last) / 1000)
      last = now
      if (running) {
        setParticles(prev => {
          // Speed scales with √T. State target:
          //   solid  T<260   → very slow + spring back to lattice
          //   liquid 260-373 → moderate, contained
          //   gas    >373    → fast, can escape if at top
          const speedScale = Math.sqrt(temp / 300)
          const isSolid = temp < 260
          const isGas   = temp > 373
          return prev.map((p, i) => {
            // Slight Brownian kick scaled by T
            let vx = p.vx + (Math.random() - 0.5) * 8 * speedScale
            let vy = p.vy + (Math.random() - 0.5) * 8 * speedScale
            // Cap to terminal velocity
            const cap = 30 + 110 * speedScale
            const sp = Math.hypot(vx, vy)
            if (sp > cap) { vx = vx / sp * cap; vy = vy / sp * cap }

            // For solid: weak spring back to a lattice spot
            if (isSolid) {
              const col = i % 10, row = Math.floor(i / 10)
              const tx = 60 + col * 36, ty = 110 + row * 30
              vx += (tx - p.x) * 1.5
              vy += (ty - p.y) * 1.5
              vx *= 0.85; vy *= 0.85
            }

            let x = p.x + vx * dt, y = p.y + vy * dt
            let escaped = p.escaped

            // Walls
            if (x < 20) { x = 20; vx = Math.abs(vx) }
            if (x > W - 20) { x = W - 20; vx = -Math.abs(vx) }
            if (y > H - 20) { y = H - 20; vy = -Math.abs(vy) }

            // Top — gas particles can escape, others bounce
            if (y < 40) {
              if (isGas && Math.abs(vy) > 80) escaped = true
              else { y = 40; vy = Math.abs(vy) }
            }

            // Re-spawn escaped after a while (so the box doesn't empty)
            if (escaped && y < -40) {
              x = 30 + Math.random() * (W - 60)
              y = H - 25
              vx = (Math.random() - 0.5) * 50
              vy = -50
              escaped = false
            }

            return { x, y, vx, vy, escaped }
          })
        })
      }
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [running, temp])

  function start() { setRunning(true) }
  function stop()  { setRunning(false) }
  function reset() { setParticles(init()); setTemp(300); setRunning(true) }

  const state = temp < 260 ? 'SOLID' : temp <= 373 ? 'LIQUID' : 'GAS'
  const stateColor = temp < 260 ? '#88c8ff' : temp <= 373 ? '#88ee88' : '#ee8866'

  return (
    <ChemShell title={variant === 'phase' ? 'Phase Changes — Evaporation & Boiling' : 'Kinetic Molecular Theory — Particles in Motion'}
      subtitle="Matter is made of tiny particles in constant random motion. Temperature is just average kinetic energy. Cool the system → particles slow and lock in place (solid). Warm it → they slide past each other (liquid). Heat it past the boiling point → they fly free (gas)."
      type="Physical States"
      equation="Average KE  ∝  Absolute Temperature (Kelvin)\n  Solid  ←   T low   ·   Liquid   ·   T high   →   Gas"
      tags={[['KMT','#5040a0'],['States of Matter','#a07030'],['Class 9 Ch.5','#1a6030']]}
      procedure={[
        { step:1, emoji:'❄️', title:'Cool to solid', text:'Drag the slider below ~ 260 K. Particles barely move and sit at fixed positions — a solid.' },
        { step:2, emoji:'💧', title:'Warm to liquid', text:'Between 273–373 K particles flow but stay in the container — a liquid.' },
        { step:3, emoji:'🔥', title:'Heat to gas', text:'Above the boiling point (373 K for water) fast particles escape the surface — evaporation/boiling.' },
        { step:4, emoji:'⚖️', title:'KMT principles', text:'(a) Particles are in constant random motion. (b) Average KE ∝ absolute T. (c) Collisions are perfectly elastic for ideal gases.' },
      ]}>
      <DarkPanel padding="0">
        <ControlBar onStart={start} onStop={stop} onReset={reset} running={running} />
        <div style={{ padding:'1.25rem' }}>
          <Slider label={`Temperature (current state: ${state})`} value={temp}
            min={100} max={600} step={10} unit="K" onChange={setTemp} color={stateColor} />

          <svg viewBox={`0 0 ${W} ${H}`} style={{ width:'100%', height:'auto',
            maxHeight:'380px', background:'#0e0d0a', borderRadius:'10px', marginTop:'10px' }}>
            {/* Container */}
            <rect x="20" y="40" width={W - 40} height={H - 60} rx="6"
              fill="rgba(120,180,220,0.04)"
              stroke={stateColor} strokeWidth="1.4" strokeOpacity="0.6" />
            <text x={W/2} y="32" textAnchor="middle" fontSize="11" fill={stateColor}
              letterSpacing="2" fontWeight="700">{state}</text>

            {/* Boiling threshold line */}
            <line x1="20" y1="40" x2={W-20} y2="40" stroke="#e6a070"
              strokeWidth="0.7" strokeDasharray="3,3" opacity="0.5" />

            {/* Particles */}
            {particles.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="4"
                fill={state === 'SOLID' ? '#88c8ff' : state === 'LIQUID' ? '#88ee88' : '#ee8866'}
                opacity={p.escaped ? 0 : 0.95} />
            ))}

            <text x="20" y={H - 6} fontSize="9" fill="#7a6a5e">
              Avg speed ∝ √T — collisions elastic — particles in constant random motion
            </text>
          </svg>

          <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', marginTop:'1rem' }}>
            <InfoChip color="#88c8ff">Solid: fixed positions</InfoChip>
            <InfoChip color="#88ee88">Liquid: flowing, contained</InfoChip>
            <InfoChip color="#ee8866">Gas: free, escapes</InfoChip>
            <InfoChip color="#5040a0">T (Kelvin) ∝ avg KE</InfoChip>
          </div>
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
