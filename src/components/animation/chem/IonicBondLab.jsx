import { useState, useEffect, useRef } from 'react'
import { ChemShell, DarkPanel, ControlBar, StageBar, InfoChip } from './_shared'

// Ionic bond formation: Na (2,8,1) transfers its single valence electron
// to Cl (2,8,7). Both atoms achieve octet → become Na⁺ and Cl⁻ → attract
// electrostatically to form NaCl. Animated electron transfer + lattice growth.

export default function IonicBondLab() {
  const [running, setRunning] = useState(false)
  const [t, setT]             = useState(0)   // 0..1
  const [tick, setTick]       = useState(0)
  const rafRef = useRef(null)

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

  // Three phases:
  // 0 → 0.4: atoms approach, electron starts to transfer
  // 0.4 → 0.7: ions formed, drift apart slightly to ionic bond distance
  // 0.7 → 1.0: assemble into a small NaCl lattice
  const phase = t < 0.4 ? 'approach' : t < 0.7 ? 'transfer' : 'lattice'

  // Atom positions
  const naX0 = 110, naX1 = 180
  const clX0 = 360, clX1 = 280
  const naX  = phase === 'approach' ? naX0 + (naX1 - naX0) * (t / 0.4) : naX1
  const clX  = phase === 'approach' ? clX0 + (clX1 - clX0) * (t / 0.4) : clX1
  const cy   = 170

  // Electron position (starts on Na valence shell, moves to Cl valence shell)
  const eT = Math.max(0, Math.min(1, (t - 0.25) / 0.25))
  const eStartX = naX + 30 * Math.cos(tick * 1.5)        // on Na's outer shell
  const eStartY = cy + 30 * Math.sin(tick * 1.5)
  const eEndX = clX - 35 * Math.cos(tick * 1.2 + 1)
  const eEndY = cy + 35 * Math.sin(tick * 1.2 + 1)
  const ex = eStartX + (eEndX - eStartX) * eT
  const ey = eStartY + (eEndY - eStartY) * eT

  // Configurations to display
  const naConf = phase === 'approach' && t < 0.3 ? '2, 8, 1' : '2, 8'   // becomes Na⁺
  const clConf = phase === 'approach' && t < 0.3 ? '2, 8, 7' : '2, 8, 8' // becomes Cl⁻
  const naCharge = t > 0.35 ? '+' : ''
  const clCharge = t > 0.35 ? '−' : ''

  // Lattice positions (small 3×3 cube projection appears at end)
  const showLattice = t > 0.7
  const latticeAlpha = Math.max(0, Math.min(1, (t - 0.7) / 0.3))

  const stages = ['Two neutral atoms','Atoms approach','Electron transfers','Ions formed','NaCl lattice']
  const stageIdx = !running && t === 0 ? 0
                 : t < 0.2 ? 1 : t < 0.4 ? 2 : t < 0.7 ? 3 : 4

  // Helper: draw an atom with concentric shells
  const drawAtom = (x, y, sym, conf, color, chargeSign) => {
    const shells = conf.split(',').map(s => parseInt(s.trim()))
    return (
      <g>
        {/* Shells */}
        {shells.map((_, i) => (
          <circle key={i} cx={x} cy={y} r={20 + i * 14} fill="none"
            stroke={`${color}55`} strokeWidth="0.8" strokeDasharray="2,3" />
        ))}
        {/* Nucleus */}
        <circle cx={x} cy={y} r="14" fill={color} />
        <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
          {sym}{chargeSign && <tspan fontSize="9">{chargeSign}</tspan>}
        </text>
        {/* Electrons in shells */}
        {shells.map((n, si) => {
          const r = 20 + si * 14
          const speed = 0.8 / Math.sqrt(si + 1)
          const offset = sym.charCodeAt(0) * 0.3
          return Array.from({ length: n }).map((_, i) => {
            const angle = (i / n) * Math.PI * 2 + tick * speed + offset
            const exx = x + Math.cos(angle) * r
            const eyy = y + Math.sin(angle) * r
            return <circle key={`${si}-${i}`} cx={exx} cy={eyy} r="3" fill="#88aaff" />
          })
        })}
      </g>
    )
  }

  return (
    <ChemShell title="Ionic Bond Formation: Na + Cl"
      subtitle="A sodium atom (2, 8, 1) has one electron to lose; a chlorine atom (2, 8, 7) has room for one more. Sodium hands its valence electron to chlorine — both achieve a noble-gas octet. The resulting Na⁺ and Cl⁻ ions are held together by electrostatic attraction in a giant ionic lattice."
      type="Chemical Bonding · Ionic"
      equation="Na (2,8,1)  +  Cl (2,8,7)  →  Na⁺ (2,8)  +  Cl⁻ (2,8,8)  →  NaCl(s)"
      tags={[['Ionic Bond','#a03030'],['Class 9 Ch.4','#1a6030'],['Octet Rule','#5040a0']]}
      procedure={[
        { step:1, emoji:'🧪', title:'Two reactive atoms', text:'Na has 1 valence electron — wants to lose it. Cl has 7 valence electrons — wants 1 more. Their electronegativity difference is large (~2.1).' },
        { step:2, emoji:'⚡', title:'Electron transfer', text:'The Na atom donates its single 3s electron to the Cl atom. This is an irreversible transfer, not sharing.' },
        { step:3, emoji:'➕➖', title:'Ions form', text:'Na becomes Na⁺ (smaller — lost a shell). Cl becomes Cl⁻ (slightly larger — extra repulsion).' },
        { step:4, emoji:'🧱', title:'Lattice assembly', text:'Na⁺ and Cl⁻ alternate in a 3-D giant lattice (face-centred cubic). Each Na⁺ is surrounded by 6 Cl⁻ and vice versa.' },
        { step:5, emoji:'✅', title:'Properties of ionic compounds', text:'High melting point (strong electrostatic attraction), brittle (layers shift → like-charges repel), conduct electricity when molten or dissolved (free ions).' },
      ]}>
      <DarkPanel padding="0">
        <ControlBar onStart={start} onReset={reset} running={running} extra={
          <InfoChip color={t < 0.4 ? '#a07030' : '#5aa05e'}>
            {phase === 'approach' ? 'Atoms approaching' : phase === 'transfer' ? 'Ions formed' : 'Lattice assembling'}
          </InfoChip>
        } />
        <div style={{ padding:'1.25rem' }}>
          <svg viewBox="0 0 500 360" style={{ width:'100%', height:'auto', maxHeight:'420px',
            background:'#0e0d0a', borderRadius:'10px' }}>
            {/* Atoms / ions */}
            {!showLattice && drawAtom(naX, cy, 'Na', naConf, '#ff8866', naCharge)}
            {!showLattice && drawAtom(clX, cy, 'Cl', clConf, '#5aa05e', clCharge)}

            {/* The transferring electron — visible during transfer */}
            {t > 0.2 && t < 0.7 && (
              <g>
                <circle cx={ex} cy={ey} r="6" fill="#c8b8f0" stroke="#fff" strokeWidth="1.5" />
                <text x={ex} y={ey - 12} textAnchor="middle" fontSize="9" fill="#c8b8f0"
                  fontWeight="700">e⁻</text>
              </g>
            )}

            {/* Ionic-bond electrostatic indicator */}
            {t > 0.4 && t < 0.7 && (
              <g>
                <line x1={naX + 30} y1={cy} x2={clX - 30} y2={cy}
                  stroke="rgba(200,184,240,0.5)" strokeWidth="2" strokeDasharray="4,3" />
                <text x={(naX + clX) / 2} y={cy - 10} textAnchor="middle" fontSize="10"
                  fill="#c8b8f0">electrostatic</text>
              </g>
            )}

            {/* Lattice */}
            {showLattice && (
              <g opacity={latticeAlpha} transform="translate(120 60)">
                {Array.from({ length: 4 }).map((_, row) =>
                  Array.from({ length: 4 }).map((_, col) => {
                    const isNa = (row + col) % 2 === 0
                    const x = col * 65
                    const y = row * 55
                    return (
                      <g key={`${row}-${col}`}>
                        <circle cx={x} cy={y} r={isNa ? 14 : 18}
                          fill={isNa ? '#ff8866' : '#5aa05e'} opacity="0.9" />
                        <text x={x} y={y + 4} textAnchor="middle" fontSize="9" fontWeight="700"
                          fill="#fff">{isNa ? 'Na⁺' : 'Cl⁻'}</text>
                      </g>
                    )
                  })
                )}
              </g>
            )}

            {/* Captions */}
            {!showLattice && (
              <>
                <text x={naX} y={cy + 80} textAnchor="middle" fontSize="11" fill="#ff8866"
                  fontWeight="700">
                  {t > 0.4 ? 'Na⁺ (2,8)' : 'Na (2,8,1)'}
                </text>
                <text x={clX} y={cy + 80} textAnchor="middle" fontSize="11" fill="#5aa05e"
                  fontWeight="700">
                  {t > 0.4 ? 'Cl⁻ (2,8,8)' : 'Cl (2,8,7)'}
                </text>
              </>
            )}
            {showLattice && (
              <text x="250" y="340" textAnchor="middle" fontSize="13" fill="#c8b090"
                fontWeight="700" fontFamily="monospace">
                NaCl giant ionic lattice
              </text>
            )}
          </svg>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px', marginTop:'1rem' }}>
            <div style={{ background:'#242220', border:'1px solid #3a3430', borderRadius:'8px',
              padding:'10px 12px', borderLeft:'3px solid #ff8866' }}>
              <div style={{ fontSize:'10px', color:'#ff8866', fontWeight:700 }}>SODIUM (loses 1 e⁻)</div>
              <div style={{ fontFamily:'var(--mono)', fontSize:'11px', color:'#f0d8c8', marginTop:'4px' }}>
                Na → Na⁺ + e⁻
              </div>
              <div style={{ fontSize:'10px', color:'#9a8a7a', marginTop:'2px' }}>
                EN = 0.93 (low) — readily gives up its valence e⁻
              </div>
            </div>
            <div style={{ background:'#242220', border:'1px solid #3a3430', borderRadius:'8px',
              padding:'10px 12px', borderLeft:'3px solid #5aa05e' }}>
              <div style={{ fontSize:'10px', color:'#5aa05e', fontWeight:700 }}>CHLORINE (gains 1 e⁻)</div>
              <div style={{ fontFamily:'var(--mono)', fontSize:'11px', color:'#c8e8c8', marginTop:'4px' }}>
                Cl + e⁻ → Cl⁻
              </div>
              <div style={{ fontSize:'10px', color:'#9a8a7a', marginTop:'2px' }}>
                EN = 3.16 (high) — pulls the e⁻ in
              </div>
            </div>
          </div>

          <StageBar stages={stages} current={stageIdx} />
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
