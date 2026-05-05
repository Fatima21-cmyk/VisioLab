import { useState, useEffect, useRef } from 'react'
import { ChemShell, DarkPanel, ControlBar, StageBar, Slider, InfoChip } from './_shared'

// Electrolysis of water OR brine — full electrochemical cell with:
// labeled anode (+) and cathode (-), DC source, ion migration, gas bubbles
// at the correct electrode, and gas-collection tubes that fill at the
// correct ratio (H₂:O₂ = 2:1 for water; H₂:Cl₂ = 1:1 for brine).

const VARIANTS = {
  water: {
    name:'Electrolysis of Water',
    type:'Electrolytic Decomposition',
    equation:'2H₂O → 2H₂↑ + O₂↑',
    desc:'Electric current splits water into hydrogen at the cathode and oxygen at the anode. Gas volume ratio H₂ : O₂ = 2 : 1, proving water is H₂O.',
    tags:[['Electrolysis','#2c60a0'],['Class 9 Ch.7','#1a6030'],['Redox','#5040a0']],
    cathodeRxn:'4H⁺ + 4e⁻ → 2H₂↑',
    anodeRxn:  '2H₂O → O₂↑ + 4H⁺ + 4e⁻',
    cathodeGas:{ symbol:'H₂', color:'#88ddff', ratio:2 },
    anodeGas:  { symbol:'O₂', color:'#ff8888', ratio:1 },
    cation:{ symbol:'H⁺',  color:'#88aaff' },
    anion: { symbol:'OH⁻', color:'#ffaa66' },
    electrolyteLabel:'H₂O + dilute H₂SO₄',
    electrolyteFill:'rgba(180,215,255,0.35)',
    procedure:[
      { step:1, emoji:'🧪', title:'Set up a Hofmann voltameter', text:'Fill the cell with water acidified by a few drops of H₂SO₄. Pure water is a poor conductor — the acid supplies ions so current can flow.' },
      { step:2, emoji:'⚡', title:'Connect a DC supply', text:'Connect the + terminal to the anode and the − terminal to the cathode. Use inert platinum or carbon electrodes so they do not react.' },
      { step:3, emoji:'💨', title:'Watch gases collect', text:'Bubbles rise at both electrodes. The cathode (−) tube fills with H₂ at exactly twice the rate of the anode (+) tube, which fills with O₂.' },
      { step:4, emoji:'📏', title:'Compare volumes — 2 : 1', text:'After a few minutes the H₂ column is double the O₂ column. This 2 : 1 ratio matches the formula H₂O.' },
      { step:5, emoji:'🔥', title:'Test the gases', text:'H₂: lit splint gives a squeaky pop. O₂: glowing splint relights. Both confirm the identities of the products.' },
      { step:6, emoji:'✅', title:'Half-equations', text:'Cathode: 4H⁺ + 4e⁻ → 2H₂. Anode: 2H₂O → O₂ + 4H⁺ + 4e⁻. Net: 2H₂O → 2H₂ + O₂.' },
    ],
  },
  brine: {
    name:'Electrolysis of Brine (NaCl solution)',
    type:'Electrolytic Decomposition',
    equation:'2NaCl + 2H₂O → Cl₂↑ + H₂↑ + 2NaOH',
    desc:'Concentrated NaCl solution is electrolysed industrially (the chlor-alkali process) producing hydrogen at the cathode, chlorine at the anode, and NaOH in solution.',
    tags:[['Electrolysis','#2c60a0'],['Industrial','#1a6030'],['Class 9 Ch.7','#a03030']],
    cathodeRxn:'2H⁺ + 2e⁻ → H₂↑',
    anodeRxn:  '2Cl⁻ → Cl₂↑ + 2e⁻',
    cathodeGas:{ symbol:'H₂',  color:'#88ddff', ratio:1 },
    anodeGas:  { symbol:'Cl₂', color:'#bbee66', ratio:1 },
    cation:{ symbol:'Na⁺', color:'#ffcc55' },
    anion: { symbol:'Cl⁻', color:'#88dd66' },
    electrolyteLabel:'Brine — NaCl(aq)',
    electrolyteFill:'rgba(220,228,200,0.4)',
    procedure:[
      { step:1, emoji:'🧪', title:'Prepare saturated brine', text:'Dissolve as much NaCl as possible in warm water. Pour into the electrolysis cell. Use carbon (graphite) electrodes — Pt would also work but is expensive.' },
      { step:2, emoji:'⚡', title:'Switch on the current', text:'At the anode (+), Cl⁻ ions lose electrons → Cl₂ gas. At the cathode (−), H⁺ ions gain electrons → H₂ gas. Na⁺ and OH⁻ stay in solution as NaOH.' },
      { step:3, emoji:'🟡', title:'Yellow-green Cl₂ at the anode', text:'Test with damp blue litmus — it bleaches to white. Cl₂ is toxic; perform in a fume cupboard.' },
      { step:4, emoji:'💨', title:'Colourless H₂ at the cathode', text:'Lit splint at the mouth gives a squeaky pop. Hydrogen rises in the cathode tube.' },
      { step:5, emoji:'🧴', title:'NaOH builds up in solution', text:'The remaining liquid contains Na⁺ + OH⁻ = NaOH (caustic soda). Tested with litmus — turns blue.' },
      { step:6, emoji:'✅', title:'Industrial chlor-alkali process', text:'Three valuable products: H₂ (ammonia / fuel), Cl₂ (PVC / bleach), NaOH (soap / paper). One of the largest electrochemical industries in the world.' },
    ],
  },
}

export default function ElectrolysisCell({ variant = 'water' }) {
  const v = VARIANTS[variant]
  const [running, setRunning] = useState(false)
  const [t, setT]             = useState(0)         // 0..1 progress (gas fill)
  const [voltage, setVoltage] = useState(6)         // 1..12 V
  const rafRef = useRef(null)
  const t0Ref  = useRef(0)

  // Animation loop — gas fills at rate proportional to voltage
  useEffect(() => {
    if (!running) return
    let last = performance.now()
    t0Ref.current = last
    const step = (now) => {
      const dt = (now - last) / 1000
      last = now
      setT(prev => {
        const next = Math.min(1, prev + dt * 0.06 * (voltage / 6))
        if (next >= 1) setRunning(false)
        return next
      })
      if (running) rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [running, voltage])

  const start = () => { setRunning(true) }
  const reset = () => { setRunning(false); setT(0) }

  const stages = ['Cell ready','Current ON — ions migrate','Gas evolution at electrodes','Gas columns rising',`Ratio confirmed (${v.cathodeGas.ratio}:${v.anodeGas.ratio})`]
  const stageIdx = t === 0 ? 0 : t < 0.05 ? 1 : t < 0.4 ? 2 : t < 0.95 ? 3 : 4

  // Geometry for the SVG cell
  const W = 560, H = 360
  const cellTop = 110, cellBot = 320, cellLeft = 80, cellRight = W - 80
  const electrolyteTop = cellTop + 60

  // Gas column heights (cathode side fills `ratio` × faster)
  const maxFill = electrolyteTop - cellTop - 4
  const cathodeFill = Math.min(maxFill, t * maxFill * 1.0)
  const anodeFill   = Math.min(maxFill, t * maxFill * (v.anodeGas.ratio / v.cathodeGas.ratio))

  // Bubble columns rising from each electrode
  const bubbles = (sideX, color, intensity) => {
    if (!running && t === 0) return null
    return [0,1,2,3,4,5].map(i => {
      const phase = (performance.now()/1000 + i * 0.4) % 1.5
      const y = electrolyteTop + 60 - phase * 70 * intensity
      if (y < electrolyteTop) return null
      const x = sideX + Math.sin(phase * 6 + i) * 6
      const r = 2 + (i % 3)
      const opacity = 0.5 + 0.5 * (1 - phase / 1.5)
      return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={opacity} />
    })
  }

  // Ion-migration markers (cations → cathode on left; anions → anode on right)
  const ions = []
  if (running || t > 0) {
    for (let i = 0; i < 8; i++) {
      const phaseC = ((performance.now()/1000) * 0.4 + i * 0.18) % 1
      const phaseA = ((performance.now()/1000) * 0.4 + i * 0.18 + 0.5) % 1
      // cations move from middle → cathode (left)
      const cxC = cellLeft + 60 + (1 - phaseC) * 200
      const cyC = electrolyteTop + 50 + Math.sin(phaseC * 8 + i) * 15
      ions.push(<g key={'c'+i} opacity={0.85}>
        <circle cx={cxC} cy={cyC} r={8} fill={v.cation.color} opacity={0.25} />
        <text x={cxC} y={cyC+3} textAnchor="middle" fontSize="9" fontWeight="700"
          fill={v.cation.color}>{v.cation.symbol}</text>
      </g>)
      // anions move from middle → anode (right)
      const cxA = cellRight - 60 - (1 - phaseA) * 200
      const cyA = electrolyteTop + 90 + Math.sin(phaseA * 8 + i + 1) * 15
      ions.push(<g key={'a'+i} opacity={0.85}>
        <circle cx={cxA} cy={cyA} r={8} fill={v.anion.color} opacity={0.25} />
        <text x={cxA} y={cyA+3} textAnchor="middle" fontSize="9" fontWeight="700"
          fill={v.anion.color}>{v.anion.symbol}</text>
      </g>)
    }
  }

  return (
    <ChemShell title={v.name} subtitle={v.desc} type={v.type} equation={v.equation}
      tags={v.tags} procedure={v.procedure}>
      <DarkPanel padding="0">
        <ControlBar onStart={start} onReset={reset} running={running} extra={
          <span style={{ fontSize:'11px', color:'#9a8a7a' }}>
            {Math.round(t * 100)}% complete
          </span>
        } />
        <div style={{ padding:'1.25rem' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 220px', gap:'1.25rem',
            alignItems:'start' }}>
            {/* SVG cell */}
            <svg viewBox={`0 0 ${W} ${H}`} style={{ width:'100%', height:'auto', maxHeight:'420px',
              background:'#15130f', borderRadius:'10px' }}>
              {/* DC source on top */}
              <rect x={W/2 - 60} y="14" width="120" height="46" rx="6"
                fill="#322c24" stroke="#7060a8" strokeWidth="1.5" />
              <text x={W/2} y="36" textAnchor="middle" fill="#e8dfd0" fontSize="11" fontWeight="700">
                DC SUPPLY
              </text>
              <text x={W/2} y="52" textAnchor="middle" fill="#c8b8f0" fontSize="13" fontFamily="monospace">
                {voltage} V
              </text>
              {/* + and - terminals */}
              <text x={W/2 + 38} y="32" fill="#ff8888" fontSize="14" fontWeight="700">+</text>
              <text x={W/2 - 44} y="32" fill="#88aaff" fontSize="14" fontWeight="700">−</text>

              {/* Wires from supply down to electrodes */}
              <path d={`M ${W/2 - 38} 60 V 80 H ${cellLeft + 70} V ${cellTop + 30}`}
                stroke="#88aaff" strokeWidth="2.5" fill="none" />
              <path d={`M ${W/2 + 38} 60 V 80 H ${cellRight - 70} V ${cellTop + 30}`}
                stroke="#ff8888" strokeWidth="2.5" fill="none" />

              {/* Cell body — outer beaker */}
              <path d={`M ${cellLeft} ${cellTop} L ${cellLeft} ${cellBot}
                Q ${cellLeft} ${cellBot+10} ${cellLeft+20} ${cellBot+10}
                L ${cellRight-20} ${cellBot+10}
                Q ${cellRight} ${cellBot+10} ${cellRight} ${cellBot}
                L ${cellRight} ${cellTop}`}
                fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />

              {/* Electrolyte */}
              <rect x={cellLeft+2} y={electrolyteTop} width={cellRight-cellLeft-4}
                height={cellBot-electrolyteTop} fill={v.electrolyteFill} />
              <text x={W/2} y={cellBot - 14} textAnchor="middle"
                fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">
                {v.electrolyteLabel}
              </text>

              {/* Cathode collection tube (left, −) */}
              <rect x={cellLeft+50} y={cellTop+30} width="40" height={electrolyteTop - cellTop - 30}
                fill="none" stroke="rgba(136,170,255,0.8)" strokeWidth="2" rx="4" />
              {/* gas in cathode tube — fills from bottom up */}
              <rect x={cellLeft+52} y={electrolyteTop - cathodeFill}
                width="36" height={cathodeFill}
                fill={v.cathodeGas.color} opacity="0.55" />
              <text x={cellLeft+70} y={cellTop+24} textAnchor="middle"
                fill="#88aaff" fontSize="11" fontWeight="700">−  CATHODE</text>
              <text x={cellLeft+70} y={cellTop+52} textAnchor="middle"
                fill={v.cathodeGas.color} fontSize="11" fontWeight="700"
                fontFamily="monospace">{v.cathodeGas.symbol}</text>

              {/* Anode collection tube (right, +) */}
              <rect x={cellRight-90} y={cellTop+30} width="40" height={electrolyteTop - cellTop - 30}
                fill="none" stroke="rgba(255,136,136,0.8)" strokeWidth="2" rx="4" />
              <rect x={cellRight-88} y={electrolyteTop - anodeFill}
                width="36" height={anodeFill}
                fill={v.anodeGas.color} opacity="0.55" />
              <text x={cellRight-70} y={cellTop+24} textAnchor="middle"
                fill="#ff8888" fontSize="11" fontWeight="700">+  ANODE</text>
              <text x={cellRight-70} y={cellTop+52} textAnchor="middle"
                fill={v.anodeGas.color} fontSize="11" fontWeight="700"
                fontFamily="monospace">{v.anodeGas.symbol}</text>

              {/* Electrodes (Pt rods dipping into electrolyte) */}
              <rect x={cellLeft+67} y={electrolyteTop} width="6" height={cellBot-electrolyteTop-20}
                fill="#aaa" stroke="#666" strokeWidth="1" />
              <rect x={cellRight-73} y={electrolyteTop} width="6" height={cellBot-electrolyteTop-20}
                fill="#aaa" stroke="#666" strokeWidth="1" />

              {/* Bubbles rising at each electrode */}
              {bubbles(cellLeft+70, v.cathodeGas.color, 1.0)}
              {bubbles(cellRight-70, v.anodeGas.color, v.anodeGas.ratio / v.cathodeGas.ratio)}

              {/* Ion-migration markers in the electrolyte */}
              {ions}

              {/* Volume tick marks on the tubes */}
              {[0.25, 0.5, 0.75].map((f, i) => {
                const ty = electrolyteTop - maxFill * f
                return <g key={i}>
                  <line x1={cellLeft+50} y1={ty} x2={cellLeft+45} y2={ty} stroke="rgba(255,255,255,0.3)" />
                  <line x1={cellRight-50} y1={ty} x2={cellRight-45} y2={ty} stroke="rgba(255,255,255,0.3)" />
                </g>
              })}
            </svg>

            {/* Side panel — controls + half-equations */}
            <div>
              <div style={{ marginBottom:'1rem' }}>
                <div style={{ fontSize:'11px', color:'#9a8a7a', letterSpacing:'1px', marginBottom:'8px' }}>
                  CONTROLS
                </div>
                <Slider label="Voltage" value={voltage} min={1} max={12} unit="V" color="#7060a8"
                  onChange={setVoltage} />
                <div style={{ fontSize:'10px', color:'#7a6a5e', lineHeight:1.5 }}>
                  Higher voltage → faster ion movement → faster gas evolution.
                </div>
              </div>

              <div style={{ background:'#242220', border:'1px solid #3a3430', borderRadius:'8px',
                padding:'10px 12px', marginBottom:'10px' }}>
                <div style={{ fontSize:'10px', color:'#88aaff', fontWeight:700, marginBottom:'4px' }}>
                  CATHODE (−) · reduction
                </div>
                <div style={{ fontFamily:'var(--mono)', fontSize:'11px', color:'#c8d8f0' }}>
                  {v.cathodeRxn}
                </div>
              </div>

              <div style={{ background:'#242220', border:'1px solid #3a3430', borderRadius:'8px',
                padding:'10px 12px', marginBottom:'10px' }}>
                <div style={{ fontSize:'10px', color:'#ff8888', fontWeight:700, marginBottom:'4px' }}>
                  ANODE (+) · oxidation
                </div>
                <div style={{ fontFamily:'var(--mono)', fontSize:'11px', color:'#f0c8c8' }}>
                  {v.anodeRxn}
                </div>
              </div>

              <div style={{ display:'flex', gap:'6px', flexWrap:'wrap' }}>
                <InfoChip color="#88aaff">{v.cation.symbol} → cathode</InfoChip>
                <InfoChip color="#ff8888">{v.anion.symbol} → anode</InfoChip>
              </div>
            </div>
          </div>

          <StageBar stages={stages} current={stageIdx} />
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
