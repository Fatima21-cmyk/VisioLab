import { useState, useEffect, useRef } from 'react'
import { ChemShell, DarkPanel, ControlBar, StageBar, InfoChip } from './_shared'

// Acid–base titration: NaOH (with phenolphthalein) in a flask, HCl from
// a burette. Live pH curve plotted as titrant is added; flask colour
// shifts pink → colourless at the equivalence point.

const FLASK_INITIAL_VOL = 25     // mL of NaOH
const FLASK_CONC        = 1.0    // M NaOH
const TITRANT_CONC      = 1.0    // M HCl

// pH from moles of OH⁻ remaining (or moles of H⁺ in excess)
function computePH(addedML) {
  const molNaOH  = FLASK_INITIAL_VOL/1000 * FLASK_CONC
  const molHCl   = addedML/1000 * TITRANT_CONC
  const totalVol = (FLASK_INITIAL_VOL + addedML) / 1000
  if (Math.abs(molNaOH - molHCl) < 1e-9 || totalVol <= 0) return 7
  if (molNaOH > molHCl) {
    const pOH = -Math.log10((molNaOH - molHCl) / totalVol)
    return Math.max(0, Math.min(14, 14 - pOH))
  } else {
    const pH = -Math.log10((molHCl - molNaOH) / totalVol)
    return Math.max(0, Math.min(14, pH))
  }
}

// Phenolphthalein colour: pink above pH 8.2, fading 8.2 → 10, colourless below
function indicatorColour(pH) {
  if (pH >= 10) return 'rgba(220,80,180,0.7)'
  if (pH <= 8.2) return 'rgba(240,235,225,0.4)'
  const t = (pH - 8.2) / (10 - 8.2)
  const r = Math.round(240 - 20 * t)
  const g = Math.round(235 - 155 * t)
  const b = Math.round(225 - 45 * t)
  return `rgba(${r},${g},${b},${0.4 + 0.3 * t})`
}

export default function NeutralizationLab() {
  const [added, setAdded]     = useState(0)      // mL of HCl
  const [running, setRunning] = useState(false)
  const [drops, setDrops]     = useState([])     // active drop animations
  const dropRef = useRef(0)

  // Auto-titrate when running
  useEffect(() => {
    if (!running) return
    let last = performance.now()
    let raf
    const step = (now) => {
      const dt = (now - last) / 1000
      last = now
      setAdded(prev => {
        // Slow approaching equivalence point so the user can see the colour change
        const distance = Math.abs(FLASK_INITIAL_VOL - prev)
        const rate = distance < 1.5 ? 0.4 : distance < 4 ? 1.5 : 4
        const next = Math.min(50, prev + dt * rate)
        if (next >= 50) setRunning(false)
        return next
      })
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [running])

  // Spawn a falling drop now and then while running
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      const dropId = ++dropRef.current
      setDrops(d => [...d, { id: dropId, t: 0 }])
      setTimeout(() => setDrops(d => d.filter(x => x.id !== dropId)), 600)
    }, 300)
    return () => clearInterval(id)
  }, [running])

  // Animate drop "t" position
  useEffect(() => {
    if (drops.length === 0) return
    let raf
    const step = () => {
      setDrops(d => d.map(x => ({ ...x, t: Math.min(1, x.t + 0.04) })))
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [drops.length === 0])

  const start = () => setRunning(true)
  const reset = () => { setRunning(false); setAdded(0); setDrops([]) }

  const pH = computePH(added)
  const colour = indicatorColour(pH)
  const equivalence = (FLASK_INITIAL_VOL * FLASK_CONC) / TITRANT_CONC   // 25 mL
  const atEquivalence = Math.abs(added - equivalence) < 0.5

  // Build pH curve points
  const curvePts = []
  for (let v = 0; v <= 50; v += 0.5) {
    if (v > added + 0.1) break
    const x = 30 + (v / 50) * 240
    const y = 250 - (computePH(v) / 14) * 200
    curvePts.push(`${x},${y}`)
  }

  const stages = ['Setup','Adding HCl','Approaching end-point','Equivalence reached','Past end-point']
  const stageIdx = added === 0 ? 0
                 : added < equivalence - 2 ? 1
                 : added < equivalence - 0.3 ? 2
                 : atEquivalence ? 3 : 4

  return (
    <ChemShell title="Acid–Base Neutralization (Titration)"
      subtitle="A burette of HCl drips into a flask of NaOH containing phenolphthalein. The pink colour disappears at the equivalence point (pH 7), and the live pH curve shows the characteristic S-shape of a strong acid / strong base titration."
      type="Neutralization · Titration"
      equation="NaOH + HCl → NaCl + H₂O    (H⁺ + OH⁻ → H₂O)"
      tags={[['Acid–Base','#a03030'],['Class 9 Ch.8','#1a6030'],['Indicator','#5040a0']]}
      procedure={[
        { step:1, emoji:'🧪', title:'Prepare the flask', text:'Pipette 25 mL of 1 M NaOH into a conical flask. Add 2–3 drops of phenolphthalein — solution turns pink (alkaline).' },
        { step:2, emoji:'⚗️', title:'Fill the burette', text:'Fill the burette with 1 M HCl. Note the initial reading at the bottom of the meniscus.' },
        { step:3, emoji:'💧', title:'Titrate slowly', text:'Open the tap. Add HCl drop by drop, swirling the flask. The pink colour fades.' },
        { step:4, emoji:'🌸', title:'End-point', text:'When one final drop turns the solution permanently colourless (pH ≈ 7), record the burette reading.' },
        { step:5, emoji:'🧮', title:'Calculate concentration', text:'Use M₁V₁ = M₂V₂. With 25 mL of 1 M NaOH the equivalence volume of 1 M HCl is exactly 25 mL.' },
      ]}>
      <DarkPanel padding="0">
        <ControlBar onStart={start} onReset={reset} running={running} extra={
          <InfoChip color={atEquivalence ? '#1a6030' : '#a07030'}>
            pH = {pH.toFixed(2)}
          </InfoChip>
        } />
        <div style={{ padding:'1.25rem' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 320px', gap:'1.25rem',
            alignItems:'start' }}>
            {/* Apparatus */}
            <svg viewBox="0 0 400 380" style={{ width:'100%', height:'auto', maxHeight:'480px',
              background:'#15130f', borderRadius:'10px' }}>
              {/* Stand */}
              <rect x="20" y="20" width="6" height="340" fill="#5a4a38" />
              <rect x="20" y="350" width="100" height="10" fill="#5a4a38" rx="2" />
              <rect x="26" y="40" width="60" height="3" fill="#5a4a38" />

              {/* Burette */}
              <g transform="translate(80 50)">
                <rect x="20" y="0" width="22" height="200" fill="rgba(200,220,240,0.08)"
                  stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" rx="2" />
                {/* HCl level */}
                <rect x="22" y={4 + (added/50) * 192} width="18" height={196 - (added/50) * 192}
                  fill="rgba(255,180,180,0.45)" />
                {/* Tick marks */}
                {[0, 10, 20, 30, 40, 50].map((v, i) => (
                  <g key={v}>
                    <line x1="42" y1={4 + (v/50) * 192} x2="48" y2={4 + (v/50) * 192}
                      stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                    <text x="50" y={4 + (v/50) * 192 + 3} fontSize="8"
                      fill="rgba(255,255,255,0.5)" fontFamily="monospace">{v}</text>
                  </g>
                ))}
                {/* Tap */}
                <rect x="24" y="200" width="14" height="10" fill="#7060a8" rx="1" />
                <circle cx="31" cy="205" r="4" fill="#9a8acc" />
                {/* Tip */}
                <path d="M 28 210 L 31 224 L 34 210 Z" fill="rgba(255,180,180,0.6)" />

                {/* Falling drops */}
                {drops.map(d => (
                  <circle key={d.id} cx="31" cy={224 + d.t * 76} r="3"
                    fill="rgba(255,150,150,0.85)" />
                ))}
              </g>

              {/* Conical flask under the burette */}
              <g transform="translate(60 290)">
                <path d="M 30 0 L 30 18 L 0 70 Q 0 86 50 86 Q 100 86 100 70 L 70 18 L 70 0 Z"
                  fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
                <defs>
                  <clipPath id="flaskClip">
                    <path d="M 30 0 L 30 18 L 0 70 Q 0 86 50 86 Q 100 86 100 70 L 70 18 L 70 0 Z" />
                  </clipPath>
                </defs>
                <rect x="0" y="34" width="100" height="52" fill={colour}
                  clipPath="url(#flaskClip)" style={{ transition:'fill 0.4s' }} />
                <text x="50" y="74" textAnchor="middle" fill="rgba(255,255,255,0.6)"
                  fontSize="9" fontFamily="monospace">NaOH + indicator</text>
                <text x="50" y="100" textAnchor="middle" fill="#9a8a7a" fontSize="9">
                  {(FLASK_INITIAL_VOL + added).toFixed(1)} mL
                </text>
              </g>

              {/* HCl label */}
              <text x="115" y="62" fill="#ff9a9a" fontSize="10" fontWeight="700">HCl 1 M</text>
              <text x="115" y="74" fill="#9a8a7a" fontSize="9">{added.toFixed(1)} mL added</text>
            </svg>

            {/* pH curve panel */}
            <div>
              <div style={{ background:'#1c1a18', border:'1px solid #3a3430', borderRadius:'10px',
                padding:'10px' }}>
                <div style={{ fontSize:'11px', color:'#9a8a7a', letterSpacing:'1px',
                  marginBottom:'6px' }}>LIVE pH CURVE</div>
                <svg viewBox="0 0 290 270" style={{ width:'100%', height:'auto' }}>
                  {/* Axes */}
                  <line x1="30" y1="10" x2="30" y2="250" stroke="#5a4a38" strokeWidth="1" />
                  <line x1="30" y1="250" x2="280" y2="250" stroke="#5a4a38" strokeWidth="1" />
                  {/* y-axis labels: pH */}
                  {[0, 7, 14].map(p => (
                    <g key={p}>
                      <line x1="28" y1={250 - (p/14)*200} x2="32" y2={250 - (p/14)*200}
                        stroke="#5a4a38" />
                      <text x="22" y={250 - (p/14)*200 + 3} textAnchor="end" fontSize="9"
                        fill="#9a8a7a">{p}</text>
                    </g>
                  ))}
                  <text x="14" y="135" fontSize="9" fill="#9a8a7a"
                    transform="rotate(-90 14 135)">pH</text>
                  {/* x-axis labels: mL HCl */}
                  {[0, 25, 50].map(v => (
                    <g key={v}>
                      <line x1={30 + (v/50)*240} y1="248" x2={30 + (v/50)*240} y2="252"
                        stroke="#5a4a38" />
                      <text x={30 + (v/50)*240} y="264" textAnchor="middle" fontSize="9"
                        fill="#9a8a7a">{v}</text>
                    </g>
                  ))}
                  <text x="155" y="270" textAnchor="middle" fontSize="9"
                    fill="#9a8a7a">mL HCl</text>
                  {/* Equivalence vertical guide */}
                  <line x1={30 + (equivalence/50)*240} y1="10"
                    x2={30 + (equivalence/50)*240} y2="250"
                    stroke="rgba(80,140,80,0.4)" strokeWidth="1" strokeDasharray="3,3" />
                  <text x={30 + (equivalence/50)*240 + 3} y="20" fontSize="9" fill="#5aa05e">
                    eq. pt
                  </text>
                  {/* pH = 7 horizontal */}
                  <line x1="30" y1={250 - (7/14)*200} x2="270" y2={250 - (7/14)*200}
                    stroke="rgba(255,180,80,0.25)" strokeWidth="1" strokeDasharray="3,3" />
                  {/* The curve so far */}
                  {curvePts.length > 1 && (
                    <polyline points={curvePts.join(' ')} fill="none"
                      stroke="#7060a8" strokeWidth="2.5" />
                  )}
                  {/* Current point */}
                  <circle cx={30 + (added/50)*240} cy={250 - (pH/14)*200} r="4"
                    fill={atEquivalence ? '#5aa05e' : '#c8b8f0'} />
                </svg>
              </div>

              {/* Readouts */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'8px',
                marginTop:'10px' }}>
                <div style={{ background:'#242220', border:'1px solid #3a3430', borderRadius:'8px',
                  padding:'8px 10px' }}>
                  <div style={{ fontSize:'9px', color:'#9a8a7a' }}>HCl ADDED</div>
                  <div style={{ fontSize:'14px', color:'#c8b090', fontWeight:700,
                    fontFamily:'var(--mono)' }}>{added.toFixed(2)} mL</div>
                </div>
                <div style={{ background:'#242220', border:'1px solid #3a3430', borderRadius:'8px',
                  padding:'8px 10px' }}>
                  <div style={{ fontSize:'9px', color:'#9a8a7a' }}>pH</div>
                  <div style={{ fontSize:'14px',
                    color: atEquivalence ? '#5aa05e' : pH > 8.2 ? '#c878d8' : '#d8a878',
                    fontWeight:700, fontFamily:'var(--mono)' }}>{pH.toFixed(2)}</div>
                </div>
              </div>

              <div style={{ marginTop:'10px', fontSize:'10px', color:'#9a8a7a', lineHeight:1.5 }}>
                Phenolphthalein is pink above pH 8.2 and colourless below. The end-point
                appears as the last visible drop turns the solution permanently clear.
              </div>
            </div>
          </div>

          <StageBar stages={stages} current={stageIdx} />
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
