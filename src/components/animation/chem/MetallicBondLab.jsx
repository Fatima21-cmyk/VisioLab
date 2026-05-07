import { useEffect, useRef, useState } from 'react'
import { ChemShell, DarkPanel, ControlBar, InfoChip, Slider } from './_shared'

// Metallic bonding — "sea of electrons" model. A regular lattice of
// positive metal cations sits in a sea of delocalised electrons.
// Connecting a battery makes the electron sea drift → current flows.

export default function MetallicBondLab() {
  const [running, setRunning] = useState(false)
  const [voltage, setVoltage] = useState(40)   // 0..100
  const [tick,    setTick]    = useState(0)
  const rafRef = useRef(null)

  useEffect(() => {
    let last = performance.now()
    const loop = (now) => {
      setTick(t => t + (now - last) / 1000)
      last = now
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  function start() { setRunning(true) }
  function stop()  { setRunning(false) }
  function reset() { setRunning(false); setVoltage(40) }

  // Cation lattice: 6 × 4 grid
  const cations = []
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 6; c++) {
      cations.push({ x: 70 + c * 60, y: 70 + r * 60, id: `${r}-${c}` })
    }
  }

  // Free electrons: 30 of them drifting
  const drift = running ? voltage * 0.012 : 0
  const electrons = Array.from({ length: 30 }, (_, i) => {
    const baseX = 50 + ((i * 53) % 380)
    const baseY = 50 + ((i * 71) % 240)
    // Random local jiggle + drift to the right when V > 0
    const jx = Math.sin(tick * 1.7 + i) * 6
    const jy = Math.cos(tick * 2.1 + i * 1.3) * 5
    let x = baseX + jx + ((tick * drift * 60) % 380)
    if (x > 430) x -= 400
    return { x, y: baseY + jy }
  })

  return (
    <ChemShell title="Metallic Bond — Sea of Electrons"
      subtitle="Metal atoms release their valence electrons into a delocalised electron sea. The lattice of positive metal ions is held together by attraction to this shared pool of negative charge — that's the metallic bond. Connect a battery and the sea drifts → electric current."
      type="Bonding"
      equation="Metal atoms  →  M⁺ cation lattice  +  delocalised valence e⁻ sea"
      tags={[['Metallic Bond','#5040a0'],['Sea of Electrons','#a07030'],['Class 9 Ch.4','#1a6030']]}
      procedure={[
        { step:1, emoji:'🔩', title:'Lattice of cations', text:'Metal atoms sit in a regular grid, each having lost their valence electrons → M⁺ ions.' },
        { step:2, emoji:'🌊', title:'Sea of electrons', text:'The released electrons are not stuck to any single atom — they roam freely through the entire metal.' },
        { step:3, emoji:'🔋', title:'Apply voltage', text:'Slide the voltage. Electrons drift toward the + terminal → that drift IS electric current.' },
        { step:4, emoji:'🔨', title:'Why metals are malleable', text:'Push a layer of cations sideways: the electron sea simply re-distributes, so the metal bends instead of breaking.' },
        { step:5, emoji:'✨', title:'Why metals are shiny', text:'Free electrons reflect light at almost any wavelength → metallic lustre.' },
      ]}>
      <DarkPanel padding="0">
        <ControlBar onStart={start} onStop={stop} onReset={reset} running={running} />
        <div style={{ padding:'1.25rem' }}>
          <div style={{ marginBottom:'10px' }}>
            <Slider label="Battery voltage" value={voltage} min={0} max={100} step={5}
              unit="%" onChange={setVoltage} color="#88c8ff" />
          </div>
          <svg viewBox="0 0 480 320" style={{ width:'100%', height:'auto', maxHeight:'400px',
            background:'#0e0d0a', borderRadius:'10px' }}>

            {/* Battery terminals */}
            <rect x="20" y="135" width="14" height="60" fill="#a08060" />
            <text x="27" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#e6a070">−</text>
            <rect x="446" y="135" width="14" height="60" fill="#6080a8" />
            <text x="453" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#88c8ff">+</text>

            {/* Metal block boundary */}
            <rect x="40" y="40" width="400" height="240" rx="14"
              fill="rgba(200,180,140,0.05)" stroke="rgba(200,180,140,0.25)" strokeWidth="1.5" />
            <text x="240" y="32" textAnchor="middle" fontSize="11" fill="#9a8a7a"
              letterSpacing="2">METAL LATTICE  (e.g. Cu, Fe, Na)</text>

            {/* Cations */}
            {cations.map(c => (
              <g key={c.id}>
                <circle cx={c.x} cy={c.y} r="14" fill="#c87838" stroke="#5a3818" strokeWidth="1" />
                <text x={c.x} y={c.y + 4} textAnchor="middle" fontSize="11"
                  fontWeight="700" fill="#fff">M⁺</text>
              </g>
            ))}

            {/* Electron sea cloud (subtle) */}
            <ellipse cx="240" cy="160" rx="200" ry="115"
              fill="rgba(120,170,255,0.06)" />

            {/* Electrons */}
            {electrons.map((e, i) => (
              <g key={i}>
                <circle cx={e.x} cy={e.y} r="3" fill="#88aaff" opacity="0.85" />
                {running && voltage > 10 && (
                  <line x1={e.x - 8} y1={e.y} x2={e.x} y2={e.y}
                    stroke="#88aaff" strokeWidth="0.8" opacity="0.4" />
                )}
              </g>
            ))}

            {/* Direction arrow when current flows */}
            {running && voltage > 10 && (
              <g>
                <line x1="100" y1="300" x2="380" y2="300" stroke="#88c8ff"
                  strokeWidth="1.5" markerEnd="url(#mb-arr)" />
                <text x="240" y="295" textAnchor="middle" fontSize="10" fill="#88c8ff">
                  electron drift  →  electric current
                </text>
                <defs>
                  <marker id="mb-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <polygon points="0 0, 6 3, 0 6" fill="#88c8ff" />
                  </marker>
                </defs>
              </g>
            )}
          </svg>

          <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', marginTop:'1rem' }}>
            <InfoChip color="#c87838">M⁺ cation</InfoChip>
            <InfoChip color="#88aaff">Delocalised electron</InfoChip>
            <InfoChip color="#5040a0">Metallic bond = lattice ↔ electron-sea attraction</InfoChip>
            <InfoChip color="#1a6030">{running ? '▶ Current flowing' : '⏹ No current'}</InfoChip>
          </div>
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
