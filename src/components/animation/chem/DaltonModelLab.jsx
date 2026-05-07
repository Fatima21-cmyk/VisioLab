import { useEffect, useRef, useState } from 'react'
import { ChemShell, DarkPanel, ControlBar, InfoChip } from './_shared'

// Dalton (1808) — atoms as tiny indivisible solid spheres.
// Visualisation: many opaque spheres of two colours combine in a fixed
// whole-number ratio (2:1) to form compound "molecules". The key idea
// is that the spheres themselves are solid and unbreakable; nothing
// inside them is ever shown.

export default function DaltonModelLab() {
  const [running, setRunning] = useState(false)
  const [phase,   setPhase]   = useState(0)   // 0 separate → 1 combining → 2 combined
  const [seed,    setSeed]    = useState(0)
  const tRef = useRef(null)

  useEffect(() => () => clearTimeout(tRef.current), [])

  function start() {
    setRunning(true)
    setPhase(1)
    tRef.current = setTimeout(() => {
      setPhase(2)
      setRunning(false)
    }, 2200)
  }

  function stop() {
    clearTimeout(tRef.current)
    setRunning(false)
  }

  function reset() {
    clearTimeout(tRef.current)
    setRunning(false)
    setPhase(0)
    setSeed(s => s + 1)
  }

  // 8 hydrogen atoms (white) and 4 oxygen atoms (red) → 4 H₂O
  // Element O = red, H = white (per spec convention)
  const H_COLOR = '#f4f4f4'
  const O_COLOR = '#d83838'

  // Generate stable random offsets per seed
  function rng(i) { return Math.abs(Math.sin((i + 1) * 91 + seed * 31)) }

  const reactants = []
  for (let i = 0; i < 8; i++) {
    reactants.push({ id:'H'+i, color:H_COLOR, label:'H',
      x: 60 + (i % 4) * 50,
      y: 70 + Math.floor(i / 4) * 60 + rng(i) * 6, r:14 })
  }
  for (let i = 0; i < 4; i++) {
    reactants.push({ id:'O'+i, color:O_COLOR, label:'O',
      x: 320 + (i % 2) * 60,
      y: 80 + Math.floor(i / 2) * 70 + rng(i + 20) * 6, r:18 })
  }

  // Combined products — 4 H₂O molecules arranged in a row
  const products = []
  for (let m = 0; m < 4; m++) {
    const cx = 90 + m * 90, cy = 200
    products.push({ id:'O_p'+m, color:O_COLOR, label:'O', x:cx,      y:cy,    r:18 })
    products.push({ id:'H_p'+m+'a', color:H_COLOR, label:'H', x:cx-22, y:cy+18, r:13 })
    products.push({ id:'H_p'+m+'b', color:H_COLOR, label:'H', x:cx+22, y:cy+18, r:13 })
  }

  // Interpolate phase 0 → 2
  const t = phase === 0 ? 0 : phase === 2 ? 1 : 0.5
  const balls = reactants.map((r, i) => {
    const target = i < 8
      ? products.find(p => p.id === 'H_p' + Math.floor(i/2) + (i%2===0 ? 'a' : 'b'))
      : products.find(p => p.id === 'O_p' + (i - 8))
    if (!target) return { ...r, cx:r.x, cy:r.y }
    return {
      ...r,
      cx: r.x + (target.x - r.x) * t,
      cy: r.y + (target.y - r.y) * t,
    }
  })

  return (
    <ChemShell title="Dalton's Atomic Theory — Solid Spheres"
      subtitle="Dalton imagined every atom as a tiny indivisible solid sphere. Atoms of one element are identical to each other and combine with atoms of other elements in simple whole-number ratios — like 2 H atoms with 1 O atom forming water."
      type="Atomic Structure"
      equation="2 H₂  +  O₂  →  2 H₂O      (atoms combine in whole-number ratios — Dalton 1808)"
      tags={[['Dalton 1808','#5040a0'],['Indivisible Atom','#a07030'],['Class 9 Ch.2','#1a6030']]}
      procedure={[
        { step:1, emoji:'⚪', title:'Atoms are solid spheres', text:'Every atom is a tiny ball — no internal structure, nothing inside it.' },
        { step:2, emoji:'🟰', title:'Same element = identical atoms', text:'All white (H) atoms are identical; all red (O) atoms are identical.' },
        { step:3, emoji:'➕', title:'Combine in whole-number ratios', text:'Press ▶ Start: 8 H + 4 O atoms (ratio 2:1) combine into 4 water molecules.' },
        { step:4, emoji:'⚖️', title:'Mass conserved', text:'No atom is created or destroyed — they are just rearranged.' },
        { step:5, emoji:'❗', title:'Modern correction', text:'We now know atoms ARE divisible (electron, proton, neutron) — but for chemistry the "indivisible" idea still works.' },
      ]}>
      <DarkPanel padding="0">
        <ControlBar onStart={start} onStop={stop} onReset={reset} running={running} />
        <div style={{ padding:'1.25rem' }}>
          <svg viewBox="0 0 460 270" style={{ width:'100%', height:'auto', maxHeight:'380px',
            background:'#0e0d0a', borderRadius:'10px' }}>
            <defs>
              <radialGradient id="dalton-h" cx="35%" cy="35%">
                <stop offset="0%"   stopColor="#ffffff"/>
                <stop offset="100%" stopColor="#b8b8b8"/>
              </radialGradient>
              <radialGradient id="dalton-o" cx="35%" cy="35%">
                <stop offset="0%"   stopColor="#ff7a7a"/>
                <stop offset="100%" stopColor="#a02020"/>
              </radialGradient>
            </defs>

            {/* Title bands */}
            <text x="230" y="20" textAnchor="middle" fontSize="11" fill="#9a8a7a" letterSpacing="2">
              {phase === 2 ? 'WATER MOLECULES (4 × H₂O)' :
               phase === 1 ? 'ATOMS COMBINING…' : 'INDIVIDUAL SOLID-SPHERE ATOMS'}
            </text>

            {balls.map((b) => (
              <g key={b.id}>
                <circle cx={b.cx} cy={b.cy} r={b.r}
                  fill={b.color === H_COLOR ? 'url(#dalton-h)' : 'url(#dalton-o)'}
                  stroke="#000" strokeOpacity="0.25" strokeWidth="0.6"
                  style={{ transition:'all 1.6s cubic-bezier(.4,.1,.3,1)' }} />
                <text x={b.cx} y={b.cy + 4} textAnchor="middle" fontSize={b.r * 0.7}
                  fontWeight="700" fill={b.color === H_COLOR ? '#444' : '#fff'}
                  style={{ pointerEvents:'none', transition:'all 1.6s' }}>{b.label}</text>
              </g>
            ))}

            <text x="20" y="255" fontSize="10" fill="#7a6a5e">
              Convention: O = red, H = white  ·  No internal structure shown — atoms are indivisible spheres.
            </text>
          </svg>

          <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', marginTop:'1rem' }}>
            <InfoChip color="#888888">⚪ H — same atom every time</InfoChip>
            <InfoChip color="#a03030">🔴 O — same atom every time</InfoChip>
            <InfoChip color="#5040a0">Ratio H:O = 2:1 (whole numbers)</InfoChip>
            <InfoChip color="#1a6030">{phase === 2 ? '✓ Combined' : phase === 1 ? '… Combining' : 'Separate'}</InfoChip>
          </div>
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
