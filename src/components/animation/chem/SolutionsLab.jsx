import { useEffect, useRef, useState } from 'react'
import { ChemShell, DarkPanel, ControlBar, InfoChip, Slider } from './_shared'

// Solutions / dissolution / saturation lab. A beaker of water with
// a "salt added" slider. Up to ~70 grains dissolve and surround
// themselves with water dipoles. Above that capacity the extra
// grains pile at the bottom = saturation. Tyndall toggle simulates
// scattering by colloids (showing solution vs colloid vs suspension).

const W = 460, H = 320
const SAT = 70   // capacity of solute the solvent can dissolve

// Mode presets — same simulation, different starting state. Lets the
// admin point the same template at four chapter-6 topics without forks.
const MODES = {
  dissolution: { grains: 20,        tyndall: false },
  solubility:  { grains: 40,        tyndall: false },
  saturation:  { grains: SAT,       tyndall: false },
  colloid:     { grains: SAT + 40,  tyndall: true  },
}

export default function SolutionsLab({ initialMode } = {}) {
  const preset = MODES[initialMode] || MODES.dissolution
  const [grains,    setGrains]    = useState(preset.grains)
  const [running,   setRunning]   = useState(true)
  const [tyndall,   setTyndall]   = useState(preset.tyndall)
  const [tick,      setTick]      = useState(0)
  const rafRef = useRef(null)

  useEffect(() => {
    let last = performance.now()
    const loop = (now) => {
      if (running) setTick(t => t + (now - last) / 1000)
      last = now
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [running])

  function start() { setRunning(true) }
  function stop()  { setRunning(false) }
  function reset() { setGrains(preset.grains); setTyndall(preset.tyndall); setRunning(true) }

  const dissolved = Math.min(grains, SAT)
  const undissolved = Math.max(0, grains - SAT)

  // dissolved positions
  const ions = []
  for (let i = 0; i < dissolved; i++) {
    const a = i * 2.39 + tick * 0.4 + i * 0.5
    const r = 30 + ((i * 7) % 90)
    ions.push({
      x: 60 + ((i * 17) % (W - 80)) + Math.sin(a) * 6,
      y: 110 + ((i * 23) % 160) + Math.cos(a) * 6,
      type: i % 2 === 0 ? 'cation' : 'anion',
    })
  }

  // Pile of undissolved grains at the bottom
  const pile = []
  for (let i = 0; i < undissolved; i++) {
    const col = i % 12
    const row = Math.floor(i / 12)
    pile.push({ x: 80 + col * 22, y: 280 - row * 8 })
  }

  const concentration = (dissolved / SAT) * 100
  const status =
    grains === 0     ? 'pure solvent' :
    grains < SAT * 0.7 ? 'unsaturated solution' :
    grains <= SAT      ? 'saturated solution' :
                          'saturated + undissolved (excess)'
  const statusColor =
    grains === 0     ? '#7a6a5e' :
    grains < SAT*0.7 ? '#88c8ff' :
    grains <= SAT    ? '#88ee88' : '#ee8866'

  return (
    <ChemShell title="Solutions, Dissolution & Saturation"
      subtitle="Add solute to a fixed amount of solvent and watch it dissolve. Past the solvent's capacity (saturation) any extra solute simply piles up at the bottom — no matter how long you stir."
      type="Solutions"
      equation="solute  +  solvent   →   solution\nUnsaturated  ⇌  Saturated  ←   add more   →   undissolved excess"
      tags={[['Dissolution','#5040a0'],['Saturation','#a07030'],['Class 9 Ch.6','#1a6030']]}
      procedure={[
        { step:1, emoji:'💧', title:'Pure solvent', text:'Slider at 0 — clear water, no solute.' },
        { step:2, emoji:'🧂', title:'Add solute', text:'Slide right. Solute breaks into ions and gets surrounded by water molecules (hydration shell).' },
        { step:3, emoji:'⏸️', title:'Saturation point', text:'At ~70 g per 100 g water (NaCl example) the solvent is full — no more solute can dissolve.' },
        { step:4, emoji:'📦', title:'Excess pile', text:'Past saturation, every extra grain just sits at the bottom — solid in equilibrium with dissolved ions.' },
        { step:5, emoji:'💡', title:'Tyndall test', text:'Toggle Tyndall to scatter a beam of light. True solutions look clear; colloids/suspensions scatter and the beam becomes visible.' },
      ]}>
      <DarkPanel padding="0">
        <ControlBar onStart={start} onStop={stop} onReset={reset} running={running} extra={
          <button onClick={() => setTyndall(t => !t)}
            style={{ padding:'5px 12px', borderRadius:'18px', cursor:'pointer',
              border:`1.5px solid ${tyndall ? '#7060a8' : '#3a3430'}`,
              background: tyndall ? 'rgba(112,96,168,0.15)' : '#242220',
              color: tyndall ? '#c8b8f0' : '#9a8a7a',
              fontSize:'11px', fontWeight:600 }}>💡 Tyndall {tyndall ? 'ON' : 'OFF'}</button>
        } />
        <div style={{ padding:'1.25rem' }}>
          <Slider label={`Solute added (status: ${status})`}
            value={grains} min={0} max={SAT * 2} step={1}
            unit="g" onChange={setGrains} color={statusColor} />

          <svg viewBox={`0 0 ${W} ${H}`} style={{ width:'100%', height:'auto',
            maxHeight:'420px', background:'#0e0d0a', borderRadius:'10px', marginTop:'10px' }}>
            {/* Beaker */}
            <path d="M 50 70 L 50 290 Q 50 305 65 305 L 395 305 Q 410 305 410 290 L 410 70"
              fill="rgba(120,180,220,0.06)" stroke="#88c8ff" strokeWidth="1.5" />
            <text x={W/2} y="60" textAnchor="middle" fontSize="11" fill="#88c8ff"
              letterSpacing="2">SOLUTION  (water solvent)</text>

            {/* Tyndall light beam */}
            {tyndall && (
              <g>
                <line x1="50" y1="170" x2="410" y2="170"
                  stroke="#fff5b0"
                  strokeWidth={dissolved > 0 ? 6 : 1}
                  opacity={dissolved > SAT * 0.95 ? 0.55 : 0.18} />
                <text x="20" y="174" fontSize="9" fill="#fff5b0">💡</text>
                <text x={W/2} y="160" textAnchor="middle" fontSize="9" fill="#fff5b0" opacity="0.8">
                  {grains > SAT ? '⚠ scattering visible (suspension-like)' : 'true solution → minimal scattering'}
                </text>
              </g>
            )}

            {/* Water molecules (background, subtle) */}
            {Array.from({ length: 36 }, (_, i) => {
              const x = 60 + ((i * 23) % (W - 100))
              const y = 100 + ((i * 17) % 180)
              return (
                <g key={i} opacity="0.25">
                  <circle cx={x} cy={y} r="2.5" fill="#5a8aa8" />
                </g>
              )
            })}

            {/* Dissolved ions (alternating cation / anion) */}
            {ions.map((ion, i) => (
              <g key={i}>
                <circle cx={ion.x} cy={ion.y} r="5"
                  fill={ion.type === 'cation' ? '#e6a070' : '#88c8ff'}
                  stroke="#fff" strokeWidth="0.6" />
                <text x={ion.x} y={ion.y + 2} textAnchor="middle" fontSize="6"
                  fill="#fff" fontWeight="700">
                  {ion.type === 'cation' ? '+' : '−'}
                </text>
              </g>
            ))}

            {/* Pile of undissolved solute */}
            {pile.map((p, i) => (
              <rect key={i} x={p.x} y={p.y} width="14" height="6"
                fill="#c8b890" stroke="#7a6a5e" strokeWidth="0.4" />
            ))}

            <text x={W/2} y={H - 6} textAnchor="middle" fontSize="9" fill="#7a6a5e">
              Concentration ≈ {concentration.toFixed(0)} % of saturation  ·  Capacity = {SAT} g (NaCl @ 25 °C)
            </text>
          </svg>

          <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', marginTop:'1rem' }}>
            <InfoChip color="#e6a070">+ cation</InfoChip>
            <InfoChip color="#88c8ff">− anion</InfoChip>
            <InfoChip color="#5a8aa8">solvent (H₂O)</InfoChip>
            <InfoChip color="#c8b890">undissolved excess</InfoChip>
            <InfoChip color={statusColor}>{status}</InfoChip>
          </div>
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
