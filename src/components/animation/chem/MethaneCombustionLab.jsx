import { useState, useEffect, useRef } from 'react'
import { ChemShell, DarkPanel, ControlBar, StageBar, InfoChip, Slider } from './_shared'

// CH₄ + 2 O₂ → CO₂ + 2 H₂O. Show molecules approaching the flame, breaking
// apart, recombining. Toggle "complete vs incomplete" combustion to show
// soot / CO produced when O₂ supply is limited.

export default function MethaneCombustionLab() {
  const [running, setRunning] = useState(false)
  const [oxygenSupply, setOxygenSupply] = useState(100)  // %
  const [t, setT] = useState(0)
  const [tick, setTick] = useState(0)
  const rafRef = useRef(null)

  useEffect(() => {
    if (!running) return
    let last = performance.now()
    const step = (now) => {
      const dt = (now - last) / 1000
      last = now
      setTick(x => x + dt)
      setT(prev => Math.min(1, prev + dt * 0.15))
      rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [running])

  const start = () => setRunning(true)
  const reset = () => { setRunning(false); setT(0); setTick(0) }

  const incomplete = oxygenSupply < 60

  // Flame colour shifts: blue (clean) → yellow (sooty) when O₂ low
  const flameColor = incomplete ? '#ffaa44' : '#5599ff'
  const flameInner = incomplete ? '#ff8866' : '#aaccff'

  // Reactants approaching from the left
  const reactants = []
  if (running || t > 0) {
    for (let i = 0; i < 4; i++) {
      const phase = ((tick * 0.4 + i * 0.3) % 1)
      const x = 60 + phase * 180
      const y = 130 + i * 30
      reactants.push(
        <g key={i} opacity={1 - phase * 0.7}>
          <circle cx={x - 6} cy={y - 6} r="4" fill="#cccccc" />
          <circle cx={x + 6} cy={y - 6} r="4" fill="#cccccc" />
          <circle cx={x - 6} cy={y + 6} r="4" fill="#cccccc" />
          <circle cx={x + 6} cy={y + 6} r="4" fill="#cccccc" />
          <circle cx={x} cy={y} r="9" fill="#444" />
          <text x={x} y={y + 3} textAnchor="middle" fontSize="8" fill="#fff" fontWeight="700">CH₄</text>
        </g>
      )
    }
    for (let i = 0; i < 6; i++) {
      const phase = ((tick * 0.5 + i * 0.18 + 0.2) % 1)
      const x = 80 + phase * 160
      const y = 100 + (i * 32) % 200
      reactants.push(
        <g key={'o'+i} opacity={(1 - phase * 0.7) * (oxygenSupply / 100)}>
          <circle cx={x} cy={y} r="9" fill="#aa3333" />
          <text x={x} y={y + 3} textAnchor="middle" fontSize="8" fill="#fff" fontWeight="700">O₂</text>
        </g>
      )
    }
  }

  // Flame
  const flameY = 220
  const flameX = 290
  const flameR = running ? 36 + Math.sin(tick * 6) * 6 : 0

  // Products leaving on the right
  const products = []
  if ((running || t > 0)) {
    // CO₂ (or CO if incomplete)
    for (let i = 0; i < 4; i++) {
      const phase = ((tick * 0.45 + i * 0.27) % 1)
      const x = 340 + phase * 160
      const y = 160 + i * 30
      products.push(
        <g key={'p'+i} opacity={phase < 0.85 ? 1 : (1 - phase) / 0.15}>
          <circle cx={x - 8} cy={y} r="5" fill="#aa3333" />
          <circle cx={x + 8} cy={y} r="5" fill="#aa3333" />
          <circle cx={x} cy={y} r="7" fill="#444" />
          <text x={x} y={y + 3} textAnchor="middle" fontSize="7" fill="#fff" fontWeight="700">
            {incomplete ? 'CO' : 'CO₂'}
          </text>
        </g>
      )
    }
    // H₂O
    for (let i = 0; i < 6; i++) {
      const phase = ((tick * 0.5 + i * 0.2) % 1)
      const x = 320 + phase * 180
      const y = 110 + (i * 35) % 200
      products.push(
        <g key={'h'+i} opacity={phase < 0.85 ? 1 : (1 - phase) / 0.15}>
          <circle cx={x - 5} cy={y - 4} r="3" fill="#cccccc" />
          <circle cx={x + 5} cy={y - 4} r="3" fill="#cccccc" />
          <circle cx={x} cy={y + 2} r="6" fill="#aa3333" />
          <text x={x} y={y + 5} textAnchor="middle" fontSize="6" fill="#fff" fontWeight="700">H₂O</text>
        </g>
      )
    }
    // Soot particles if incomplete
    if (incomplete) {
      for (let i = 0; i < 5; i++) {
        const phase = ((tick * 0.6 + i * 0.21) % 1)
        const x = 330 + phase * 170
        const y = 250 + (i * 18) % 60
        products.push(
          <circle key={'s'+i} cx={x} cy={y} r="2" fill="#222" opacity={1 - phase} />
        )
      }
    }
  }

  const stages = ['Reactants approach','Flame ignites','Bonds break','Products form','Equation balanced']
  const stageIdx = !running && t === 0 ? 0
                 : t < 0.2 ? 1 : t < 0.5 ? 2 : t < 0.85 ? 3 : 4

  return (
    <ChemShell title="Combustion of Methane (Natural Gas)"
      subtitle="Methane burns in oxygen to give carbon dioxide and water — releasing 890 kJ per mole. With plenty of O₂ the flame is clean and blue (complete combustion). With limited O₂ the flame turns yellow and produces toxic carbon monoxide and soot (incomplete combustion)."
      type="Combustion"
      equation={incomplete
        ? '2 CH₄ + 3 O₂ → 2 CO + 4 H₂O    (incomplete)'
        : 'CH₄ + 2 O₂ → CO₂ + 2 H₂O    (complete)'}
      tags={[['Combustion','#a03030'],['Hydrocarbon','#2c60a0'],['Class 9 Ch.8','#1a6030'],['Exothermic','#5040a0']]}
      procedure={[
        { step:1, emoji:'🧪', title:'Set up combustion tube', text:'Pass methane through a narrow jet. Light the gas. Place anhydrous CuSO₄ and lime water downstream to detect the products.' },
        { step:2, emoji:'🔥', title:'Ignite', text:'Adjust the air supply. Fully open → blue flame (complete). Closed → yellow sooty flame (incomplete).' },
        { step:3, emoji:'💧', title:'Detect H₂O', text:'White anhydrous CuSO₄ turns blue → confirms water vapour produced.' },
        { step:4, emoji:'🥛', title:'Detect CO₂', text:'Lime water turns milky → CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O.' },
        { step:5, emoji:'⚠️', title:'Why ventilation matters', text:'CO is colourless, odourless, and toxic — binds haemoglobin 200× tighter than O₂. Always ventilate gas appliances.' },
        { step:6, emoji:'✅', title:'Energy yield', text:'ΔH = −890 kJ/mol. The basis of natural-gas heating, cooking and electricity generation in CCGT power stations.' },
      ]}>
      <DarkPanel padding="0">
        <ControlBar onStart={start} onReset={reset} running={running} extra={
          <InfoChip color={incomplete ? '#ff8866' : '#5aa05e'}>
            {incomplete ? 'Incomplete (sooty)' : 'Complete (clean)'}
          </InfoChip>
        } />
        <div style={{ padding:'1.25rem' }}>
          <svg viewBox="0 0 600 360" style={{ width:'100%', height:'auto', maxHeight:'420px',
            background:'#0e0d0a', borderRadius:'10px' }}>
            {/* Reactant zone label */}
            <text x="50" y="30" fontSize="11" fill="#9a8a7a" fontWeight="700">REACTANTS</text>
            <text x="350" y="30" fontSize="11" fill="#9a8a7a" fontWeight="700">PRODUCTS</text>

            {/* Combustion chamber outline */}
            <rect x="240" y="100" width="120" height="240" fill="rgba(255,200,100,0.04)"
              stroke="rgba(255,200,100,0.3)" strokeWidth="1" rx="6" />

            {/* Reactants */}
            {reactants}

            {/* Flame */}
            {running && (
              <>
                <defs>
                  <radialGradient id="ch4flame">
                    <stop offset="0" stopColor={flameInner} stopOpacity="0.9" />
                    <stop offset="0.5" stopColor={flameColor} stopOpacity="0.6" />
                    <stop offset="1" stopColor={flameColor} stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx={flameX} cy={flameY} r={flameR + 30} fill="url(#ch4flame)" />
                <ellipse cx={flameX} cy={flameY} rx={flameR} ry={flameR * 1.4}
                  fill={flameColor} opacity="0.7" />
                <ellipse cx={flameX} cy={flameY + 4} rx={flameR * 0.4} ry={flameR * 0.7}
                  fill={flameInner} />
              </>
            )}

            {/* Products */}
            {products}

            {/* Burner stub at bottom */}
            <rect x="280" y="320" width="20" height="20" fill="#5a4a38" rx="2" />
            <text x="290" y="354" textAnchor="middle" fontSize="9" fill="#9a8a7a">burner</text>
          </svg>

          <div style={{ background:'#242220', border:'1px solid #3a3430', borderRadius:'8px',
            padding:'12px 14px', marginTop:'1rem' }}>
            <div style={{ fontSize:'10px', color:'#9a8a7a', letterSpacing:'1px',
              marginBottom:'8px' }}>STUDENT CONTROL · Adjust the O₂ supply</div>
            <Slider label="O₂ supply" value={oxygenSupply} min={0} max={100} unit="%"
              onChange={setOxygenSupply}
              color={incomplete ? '#ff8866' : '#5aa05e'} />
            <div style={{ fontSize:'11px', color:'#c8b090', marginTop:'6px', lineHeight:1.5 }}>
              {incomplete
                ? 'Limited oxygen: bonds break but not enough O atoms to make CO₂. Get CO + soot instead. Yellow flame.'
                : 'Plenty of oxygen: every C → CO₂ and every H → ½ H₂O. Clean blue flame, no soot.'}
            </div>
          </div>
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
