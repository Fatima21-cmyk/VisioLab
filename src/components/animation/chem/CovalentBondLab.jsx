import { useState, useEffect, useRef } from 'react'
import { ChemShell, DarkPanel, ControlBar, StageBar, InfoChip } from './_shared'

// Covalent bond — picker for H₂ (single), O₂ (double), N₂ (triple), HCl (polar).
// Shows two atoms approaching, electron pairs forming a shared cloud
// between the nuclei, and a Lewis structure result.

const MOLECULES = {
  h2:  { name:'H₂',  bonds:1, polar:false,
         left:{ sym:'H',  color:'#dddddd', valence:1, en:2.20 },
         right:{ sym:'H', color:'#dddddd', valence:1, en:2.20 },
         desc:'Two hydrogen atoms each share their single electron — together they get a full duet (like helium).' },
  o2:  { name:'O₂',  bonds:2, polar:false,
         left:{ sym:'O',  color:'#aa3333', valence:6, en:3.44 },
         right:{ sym:'O', color:'#aa3333', valence:6, en:3.44 },
         desc:'Two oxygen atoms share 2 pairs of electrons (a double bond) so each completes its octet.' },
  n2:  { name:'N₂',  bonds:3, polar:false,
         left:{ sym:'N',  color:'#3355aa', valence:5, en:3.04 },
         right:{ sym:'N', color:'#3355aa', valence:5, en:3.04 },
         desc:'Two nitrogen atoms share 3 pairs (a triple bond) — extremely strong, why N₂ is so stable.' },
  hcl: { name:'HCl', bonds:1, polar:true,
         left:{ sym:'H',  color:'#dddddd', valence:1, en:2.20 },
         right:{ sym:'Cl', color:'#5aa05e', valence:7, en:3.16 },
         desc:'A polar covalent bond — the more electronegative Cl pulls the shared pair closer to itself, giving Cl δ⁻ and H δ⁺.' },
}

export default function CovalentBondLab() {
  const [pick, setPick]       = useState('h2')
  const [running, setRunning] = useState(false)
  const [t, setT]             = useState(0)
  const [tick, setTick]       = useState(0)
  const rafRef = useRef(null)
  const m = MOLECULES[pick]

  useEffect(() => {
    if (!running) return
    let last = performance.now()
    const step = (now) => {
      const dt = (now - last) / 1000
      last = now
      setTick(x => x + dt)
      setT(prev => {
        const next = Math.min(1, prev + dt * 0.18)
        if (next >= 1) setRunning(false)
        return next
      })
      rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [running])

  const start = () => setRunning(true)
  const reset = () => { setRunning(false); setT(0); setTick(0) }

  const cy = 170
  const xL0 = 100, xL1 = 200
  const xR0 = 400, xR1 = 300
  const xL = xL0 + (xL1 - xL0) * t
  const xR = xR0 + (xR1 - xR0) * t

  // Polar shift — when polar, shared pair sits closer to the right atom
  const polarShift = m.polar ? 0.18 : 0

  // Shared electrons positions — bonds × 2 electrons
  const sharedElectrons = []
  for (let b = 0; b < m.bonds; b++) {
    for (let e = 0; e < 2; e++) {
      // arrange around the bond axis
      const baseY = cy + (b - (m.bonds - 1) / 2) * 18
      const angle = tick * 2 + b * 1.7 + e * Math.PI
      const radius = 8
      const cxBond = (xL + xR) / 2 + (xR - xL) * polarShift
      sharedElectrons.push({
        x: cxBond + Math.cos(angle) * radius,
        y: baseY + Math.sin(angle) * radius * 0.6,
        opacity: t > 0.3 ? 1 : 0,
      })
    }
  }

  // Lone pairs on each atom (electrons not in bonds)
  const drawLonePairs = (cx, cy, sym, color, valence, side) => {
    const lone = valence - m.bonds
    if (lone <= 0) return null
    const pairs = Math.floor(lone / 2)
    const items = []
    for (let p = 0; p < pairs; p++) {
      const a = (p / pairs) * Math.PI - Math.PI / 2
      const dx = side === 'left' ? -32 : 32
      const px = cx + dx + Math.cos(a + (side === 'left' ? Math.PI : 0)) * 18
      const py = cy + Math.sin(a + (side === 'left' ? Math.PI : 0)) * 18
      items.push(
        <g key={p}>
          <circle cx={px - 4} cy={py} r="3" fill="#88aaff" opacity="0.85" />
          <circle cx={px + 4} cy={py} r="3" fill="#88aaff" opacity="0.85" />
        </g>
      )
    }
    return items
  }

  const stages = ['Two atoms','Approach','Orbitals overlap','Pair shared','Bond formed']
  const stageIdx = !running && t === 0 ? 0
                 : t < 0.3 ? 1 : t < 0.5 ? 2 : t < 0.85 ? 3 : 4

  return (
    <ChemShell title="Covalent Bond Formation"
      subtitle="Two non-metals share electron pairs. A single bond shares 1 pair; double, 2 pairs; triple, 3 pairs. If the two atoms have different electronegativities the shared pair is pulled closer to the more electronegative one — a polar covalent bond."
      type="Chemical Bonding · Covalent"
      equation={pick === 'hcl' ? 'H· + ·Cl: → H–Cl  (polar)' :
                pick === 'h2'  ? 'H· + ·H → H–H' :
                pick === 'o2'  ? ':Ö· + ·Ö: → O=O' :
                                 ':N· + ·N: → N≡N'}
      tags={[['Covalent Bond','#2c60a0'],['Class 9 Ch.4','#1a6030'],
             m.polar ? ['Polar','#a07030'] : ['Non-polar','#5aa05e']]}
      procedure={[
        { step:1, emoji:'🧪', title:'Two non-metal atoms', text:'Each atom has unpaired valence electrons it can share to complete its octet (or duet for H).' },
        { step:2, emoji:'🤝', title:'Orbitals overlap', text:'When the atoms come close, their unpaired electron orbitals overlap and a shared electron pair forms between the nuclei.' },
        { step:3, emoji:'🔗', title:'Single, double or triple', text:'Number of shared pairs depends on how many electrons each needs. H₂: 1 pair. O₂: 2 pairs (double). N₂: 3 pairs (triple).' },
        { step:4, emoji:'⚖️', title:'Polar vs non-polar', text:'Equal-EN atoms share equally (non-polar). Different EN → unequal sharing → polar bond with δ⁺ / δ⁻ partial charges.' },
        { step:5, emoji:'✅', title:'Properties of covalent compounds', text:'Lower melting points, generally poor electrical conductors, often soluble in non-polar solvents.' },
      ]}>
      <DarkPanel padding="0">
        <ControlBar onStart={start} onReset={reset} running={running} extra={
          <InfoChip color={m.polar ? '#a07030' : '#5aa05e'}>
            {m.bonds === 1 ? 'Single bond' : m.bonds === 2 ? 'Double bond' : 'Triple bond'}
          </InfoChip>
        } />
        <div style={{ padding:'1.25rem' }}>
          <div style={{ display:'flex', gap:'6px', flexWrap:'wrap', marginBottom:'1rem' }}>
            {Object.entries(MOLECULES).map(([id, mm]) => (
              <button key={id} onClick={() => { setPick(id); reset() }}
                style={{ padding:'5px 14px', borderRadius:'20px', cursor:'pointer',
                  border:`1.5px solid ${pick===id ? '#2c60a0' : '#3a3430'}`,
                  background: pick===id ? 'rgba(44,96,160,0.15)' : '#242220',
                  color: pick===id ? '#88aaff' : '#9a8a7a',
                  fontFamily:'var(--font)', fontSize:'0.78rem', fontWeight:600 }}>
                {mm.name}
              </button>
            ))}
          </div>

          <svg viewBox="0 0 500 360" style={{ width:'100%', height:'auto', maxHeight:'420px',
            background:'#0e0d0a', borderRadius:'10px' }}>
            {/* Left atom */}
            <g>
              <circle cx={xL} cy={cy} r="22" fill={m.left.color} />
              <text x={xL} y={cy + 6} textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">
                {m.left.sym}
              </text>
              {m.polar && t > 0.6 && (
                <text x={xL} y={cy - 32} textAnchor="middle" fontSize="11" fill="#ff8866"
                  fontWeight="700">δ⁺</text>
              )}
              {drawLonePairs(xL, cy, m.left.sym, m.left.color, m.left.valence, 'left')}
            </g>

            {/* Right atom */}
            <g>
              <circle cx={xR} cy={cy} r="22" fill={m.right.color} />
              <text x={xR} y={cy + 6} textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">
                {m.right.sym}
              </text>
              {m.polar && t > 0.6 && (
                <text x={xR} y={cy - 32} textAnchor="middle" fontSize="11" fill="#88aaff"
                  fontWeight="700">δ⁻</text>
              )}
              {drawLonePairs(xR, cy, m.right.sym, m.right.color, m.right.valence, 'right')}
            </g>

            {/* Bond lines (revealed as sharing happens) */}
            {t > 0.55 && Array.from({ length: m.bonds }).map((_, i) => {
              const yOff = (i - (m.bonds - 1) / 2) * 7
              return (
                <line key={i} x1={xL + 22} y1={cy + yOff} x2={xR - 22} y2={cy + yOff}
                  stroke="#c8b090" strokeWidth="2" opacity={(t - 0.55) / 0.45} />
              )
            })}

            {/* Shared electron cloud */}
            {t > 0.3 && (
              <g>
                <ellipse cx={(xL + xR) / 2 + (xR - xL) * polarShift} cy={cy}
                  rx={28} ry={12 + m.bonds * 4}
                  fill="rgba(200,184,240,0.15)" stroke="rgba(200,184,240,0.4)" strokeWidth="1" />
                {sharedElectrons.map((e, i) => (
                  <circle key={i} cx={e.x} cy={e.y} r="3.5" fill="#c8b8f0"
                    opacity={e.opacity} />
                ))}
              </g>
            )}

            {/* Caption */}
            <text x="250" y="320" textAnchor="middle" fontSize="13" fill="#c8b090"
              fontWeight="700" fontFamily="monospace">
              {m.name} — {m.bonds === 1 ? 'single' : m.bonds === 2 ? 'double' : 'triple'} {m.polar ? 'polar' : 'non-polar'} bond
            </text>
            <text x="250" y="340" textAnchor="middle" fontSize="10" fill="#9a8a7a">
              EN difference = {Math.abs(m.left.en - m.right.en).toFixed(2)}
            </text>
          </svg>

          <div style={{ marginTop:'1rem', background:'#242220', border:'1px solid #3a3430',
            borderRadius:'8px', padding:'12px 14px', fontSize:'12px', color:'#c8b090', lineHeight:1.6 }}>
            {m.desc}
          </div>

          <StageBar stages={stages} current={stageIdx} />
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
