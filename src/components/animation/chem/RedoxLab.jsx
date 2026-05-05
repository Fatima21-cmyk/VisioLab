import { useState, useEffect, useRef } from 'react'
import { ChemShell, DarkPanel, ControlBar, StageBar, InfoChip } from './_shared'

// Iron displaces copper from CuSO₄. Iron nail dipped in blue solution.
// Animated electron transfer (Fe → Cu²⁺), copper layer deposits on the
// nail, blue solution colour fades to pale green (Fe²⁺).

export default function RedoxLab() {
  const [running, setRunning] = useState(false)
  const [t, setT]             = useState(0)   // 0..1 progress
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
        const next = Math.min(1, prev + dt * 0.07)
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

  // Solution colour: blue → green
  const blueR = 40,  blueG = 100, blueB = 200
  const greenR = 90, greenG = 150, greenB = 80
  const r = Math.round(blueR + (greenR - blueR) * t)
  const g = Math.round(blueG + (greenG - blueG) * t)
  const b = Math.round(blueB + (greenB - blueB) * t)
  const solnColour = `rgba(${r},${g},${b},0.55)`

  // Cu²⁺ ions remaining
  const cu2Remaining = Math.max(0, 14 - Math.floor(t * 14))
  // Fe²⁺ ions appearing
  const fe2Count = Math.floor(t * 14)
  // Copper layer thickness on nail
  const cuLayer = 4 + t * 10

  // Nail geometry (vertical, dipping into beaker)
  const nailX = 300, nailTop = 120, nailBot = 280

  // Active electron arrows (visible when running)
  const arrows = []
  if (running) {
    for (let i = 0; i < 5; i++) {
      const phase = ((tick * 1.2) + i * 0.2) % 1
      // electron flows from Fe (nail) to Cu²⁺ (in solution → onto nail)
      const sx = nailX + 10
      const sy = nailTop + 30 + (i * 30) % 130
      const tx = sx + 30 + Math.sin(i + tick) * 15
      const ty = sy + Math.cos(i + tick) * 10
      const mx = sx + (tx - sx) * phase
      const my = sy + (ty - sy) * phase
      arrows.push(
        <g key={i} opacity={1 - phase}>
          <circle cx={mx} cy={my} r="4" fill="#ffd966" stroke="#cc9933" strokeWidth="1" />
          <text x={mx} y={my + 3} textAnchor="middle" fontSize="7" fill="#552200" fontWeight="700">e⁻</text>
        </g>
      )
    }
  }

  // Cu²⁺ ions in solution (blue, fading)
  const cuIons = []
  for (let i = 0; i < cu2Remaining; i++) {
    const angle = (i * 137.5) * Math.PI / 180
    const radius = 60 + (i * 7) % 50
    const cx = 220 + Math.cos(angle) * radius + Math.sin(tick * 0.6 + i) * 8
    const cy = 200 + Math.sin(angle) * radius * 0.6 + Math.cos(tick * 0.5 + i) * 6
    cuIons.push(
      <g key={'cu'+i}>
        <circle cx={cx} cy={cy} r="9" fill="#4090e0" opacity="0.3" />
        <text x={cx} y={cy + 3} textAnchor="middle" fontSize="9" fontWeight="700"
          fill="#4090e0">Cu²⁺</text>
      </g>
    )
  }

  // Fe²⁺ ions appearing in solution
  const feIons = []
  for (let i = 0; i < fe2Count; i++) {
    const angle = (i * 222.5) * Math.PI / 180
    const radius = 50 + (i * 11) % 60
    const cx = 380 + Math.cos(angle) * radius + Math.sin(tick * 0.7 + i + 1) * 8
    const cy = 200 + Math.sin(angle) * radius * 0.6 + Math.cos(tick * 0.6 + i) * 6
    feIons.push(
      <g key={'fe'+i}>
        <circle cx={cx} cy={cy} r="9" fill="#5aa05e" opacity="0.3" />
        <text x={cx} y={cy + 3} textAnchor="middle" fontSize="9" fontWeight="700"
          fill="#5aa05e">Fe²⁺</text>
      </g>
    )
  }

  const stages = ['Blue CuSO₄ + Fe nail','Electron transfer begins','Cu deposits on nail','Solution fading','Pale green FeSO₄']
  const stageIdx = t === 0 ? 0 : t < 0.2 ? 1 : t < 0.6 ? 2 : t < 0.95 ? 3 : 4

  return (
    <ChemShell title="Iron Displaces Copper (Redox)"
      subtitle="An iron nail is dipped in blue copper sulfate solution. Iron is more reactive than copper, so it loses electrons to Cu²⁺. The blue Cu²⁺ ions become brown copper metal on the nail, while Fe²⁺ ions go into solution and turn it pale green."
      type="Single Displacement · Redox"
      equation="Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)"
      tags={[['Redox','#a03030'],['Displacement','#2c60a0'],['Class 9 Ch.8','#1a6030'],['Activity Series','#5040a0']]}
      procedure={[
        { step:1, emoji:'🧪', title:'Prepare CuSO₄ solution', text:'Dissolve a spatula of CuSO₄·5H₂O in 50 mL water. The solution is bright blue from Cu²⁺ ions.' },
        { step:2, emoji:'🔩', title:'Clean a fresh iron nail', text:'Sand the nail until shiny — exposes fresh Fe metal. Place into the blue solution.' },
        { step:3, emoji:'🟤', title:'Watch the Cu coat the nail', text:'Within minutes, a brown/red copper layer covers the nail. Cu²⁺ + 2e⁻ → Cu.' },
        { step:4, emoji:'🟢', title:'Solution fades to pale green', text:'Fe → Fe²⁺ + 2e⁻ goes into solution. FeSO₄ is pale green; the blue colour disappears.' },
        { step:5, emoji:'📋', title:'Half-equations', text:'Oxidation: Fe → Fe²⁺ + 2e⁻. Reduction: Cu²⁺ + 2e⁻ → Cu. Together they form a redox couple.' },
        { step:6, emoji:'✅', title:'Activity series logic', text:'Reactivity: K > Na > Ca > Mg > Al > Zn > Fe > Cu > Ag. A more reactive metal displaces a less reactive one from its salt. Cu would not displace Fe from FeSO₄ — wrong direction.' },
      ]}>
      <DarkPanel padding="0">
        <ControlBar onStart={start} onReset={reset} running={running} extra={
          <InfoChip color={t < 0.5 ? '#4090e0' : '#5aa05e'}>
            {t < 0.5 ? 'Cu²⁺ + 2e⁻ → Cu' : 'Fe → Fe²⁺ + 2e⁻'}
          </InfoChip>
        } />
        <div style={{ padding:'1.25rem' }}>
          <svg viewBox="0 0 600 360" style={{ width:'100%', height:'auto', maxHeight:'420px',
            background:'#15130f', borderRadius:'10px' }}>
            {/* Beaker */}
            <path d="M 120 120 V 290 Q 120 305 135 305 L 485 305 Q 500 305 500 290 V 120"
              fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
            {/* Solution */}
            <path d="M 122 145 V 290 Q 122 303 135 303 L 485 303 Q 498 303 498 290 V 145 Z"
              fill={solnColour} style={{ transition:'fill 0.6s' }} />
            <line x1="122" y1="145" x2="498" y2="145" stroke="rgba(255,255,255,0.3)" />

            {/* Cu²⁺ and Fe²⁺ in solution */}
            {cuIons}
            {feIons}

            {/* Iron nail (vertical bar with point) */}
            <g>
              {/* Cu coating layer (grows with t) */}
              <rect x={nailX - 8 - cuLayer/2} y={nailTop} width={16 + cuLayer}
                height={nailBot - nailTop}
                fill={`rgba(180,90,40,${0.3 + t * 0.6})`}
                style={{ transition:'all 0.6s' }} />
              {/* Iron core */}
              <rect x={nailX - 6} y={nailTop} width="12" height={nailBot - nailTop} fill="#888" stroke="#555" strokeWidth="0.5" />
              {/* Nail head */}
              <rect x={nailX - 14} y={nailTop - 8} width="28" height="10" fill="#aaa" stroke="#666" rx="1" />
              {/* Tip */}
              <path d={`M ${nailX - 6} ${nailBot} L ${nailX + 6} ${nailBot} L ${nailX} ${nailBot + 14} Z`} fill="#888" stroke="#555" />

              {/* Cu metal label when there's deposit */}
              {t > 0.2 && (
                <text x={nailX + 28} y={nailTop + 80} fill="#cc6633" fontSize="11" fontWeight="700">
                  ← Cu metal coating
                </text>
              )}
            </g>

            {/* Electron arrows */}
            {arrows}

            {/* Side labels */}
            <text x="180" y="100" fill="#4090e0" fontSize="12" fontWeight="700">
              Cu²⁺ region (fading)
            </text>
            <text x="380" y="100" fill="#5aa05e" fontSize="12" fontWeight="700">
              Fe²⁺ region (rising)
            </text>

            {/* Bottom label */}
            <text x="310" y="335" textAnchor="middle" fill="#9a8a7a" fontSize="11">
              CuSO₄(aq) + Fe(s)
            </text>
          </svg>

          {/* Half-reaction cards */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px', marginTop:'1rem' }}>
            <div style={{ background:'#242220', border:'1px solid #3a3430', borderRadius:'8px',
              padding:'10px 12px', borderLeft:'3px solid #5aa05e' }}>
              <div style={{ fontSize:'10px', color:'#5aa05e', fontWeight:700 }}>OXIDATION (Fe loses e⁻)</div>
              <div style={{ fontFamily:'var(--mono)', fontSize:'12px', color:'#c8e0c8', marginTop:'4px' }}>
                Fe → Fe²⁺ + 2e⁻
              </div>
              <div style={{ fontSize:'10px', color:'#9a8a7a', marginTop:'4px' }}>
                Oxidation state: 0 → +2
              </div>
            </div>
            <div style={{ background:'#242220', border:'1px solid #3a3430', borderRadius:'8px',
              padding:'10px 12px', borderLeft:'3px solid #4090e0' }}>
              <div style={{ fontSize:'10px', color:'#4090e0', fontWeight:700 }}>REDUCTION (Cu²⁺ gains e⁻)</div>
              <div style={{ fontFamily:'var(--mono)', fontSize:'12px', color:'#c8d8f0', marginTop:'4px' }}>
                Cu²⁺ + 2e⁻ → Cu
              </div>
              <div style={{ fontSize:'10px', color:'#9a8a7a', marginTop:'4px' }}>
                Oxidation state: +2 → 0
              </div>
            </div>
          </div>

          <StageBar stages={stages} current={stageIdx} />
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
