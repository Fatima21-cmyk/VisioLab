import { useState, useEffect, useRef } from 'react'
import { ChemShell, DarkPanel, ControlBar, StageBar, InfoChip } from './_shared'

// Conductivity apparatus: beaker with two electrodes connected to a bulb.
// Student picks a substance — bulb brightness varies with the number of
// free ions in solution. Strong electrolyte → bright. Weak → dim.
// Non-electrolyte → off.

const SUBSTANCES = [
  { id:'nacl',    name:'NaCl',         label:'Sodium chloride',     kind:'strong', ions:['Na⁺','Cl⁻'],
    cationColor:'#ffcc55', anionColor:'#88dd66', dissoc:1.0, count:14 },
  { id:'hcl',     name:'HCl',          label:'Hydrochloric acid',   kind:'strong', ions:['H⁺','Cl⁻'],
    cationColor:'#88aaff', anionColor:'#88dd66', dissoc:1.0, count:14 },
  { id:'naoh',    name:'NaOH',         label:'Sodium hydroxide',    kind:'strong', ions:['Na⁺','OH⁻'],
    cationColor:'#ffcc55', anionColor:'#ffaa66', dissoc:1.0, count:14 },
  { id:'h2so4',   name:'H₂SO₄',        label:'Sulfuric acid',       kind:'strong', ions:['H⁺','SO₄²⁻'],
    cationColor:'#88aaff', anionColor:'#dd88ff', dissoc:1.0, count:18 },
  { id:'ch3cooh', name:'CH₃COOH',      label:'Acetic acid',         kind:'weak',   ions:['H⁺','CH₃COO⁻'],
    cationColor:'#88aaff', anionColor:'#ff9966', dissoc:0.05, count:14 },
  { id:'nh4oh',   name:'NH₄OH',        label:'Ammonium hydroxide',  kind:'weak',   ions:['NH₄⁺','OH⁻'],
    cationColor:'#aaccff', anionColor:'#ffaa66', dissoc:0.02, count:14 },
  { id:'glucose', name:'C₆H₁₂O₆',      label:'Glucose',             kind:'non',    ions:[],
    cationColor:'#aaa',    anionColor:'#aaa',    dissoc:0.0, count:14 },
  { id:'urea',    name:'CO(NH₂)₂',     label:'Urea',                kind:'non',    ions:[],
    cationColor:'#aaa',    anionColor:'#aaa',    dissoc:0.0, count:14 },
  { id:'ethanol', name:'C₂H₅OH',       label:'Ethanol',             kind:'non',    ions:[],
    cationColor:'#aaa',    anionColor:'#aaa',    dissoc:0.0, count:14 },
]

const KIND_INFO = {
  strong: { label:'Strong electrolyte', color:'#1a6030', desc:'Fully dissociates → high free-ion count → bulb glows brightly.' },
  weak:   { label:'Weak electrolyte',   color:'#a07030', desc:'Partially dissociates → few free ions → bulb glows dimly.' },
  non:    { label:'Non-electrolyte',    color:'#9a8a7a', desc:'Dissolves as molecules → no free ions → bulb stays off.' },
}

export default function ConductivityLab() {
  const [pick, setPick]         = useState('nacl')
  const [conc, setConc]         = useState(50)   // 0..100 % concentration
  const [tick, setTick]         = useState(0)    // re-render driver
  const rafRef = useRef(null)
  const sub = SUBSTANCES.find(s => s.id === pick)

  // Animate ion motion via re-render every frame
  useEffect(() => {
    let last = performance.now()
    const step = (now) => {
      setTick(t => t + (now - last) / 1000)
      last = now
      rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  // Effective free-ion count depends on dissociation × concentration
  const dissoc = sub.dissoc
  const ionsCount = Math.round(sub.count * dissoc * (conc / 100))
  const brightness = Math.min(1, ionsCount / 12)   // 0..1

  // Generate ion positions (deterministic from sub.id + index)
  const ions = []
  const beakerL = 130, beakerR = 430, beakerTop = 110, beakerBot = 290
  for (let i = 0; i < ionsCount; i++) {
    const seed = i * 9.31 + pick.charCodeAt(0) * 1.7
    const baseX = beakerL + 30 + ((seed * 13) % (beakerR - beakerL - 60))
    const baseY = beakerTop + 30 + ((seed * 7) % (beakerBot - beakerTop - 50))
    const driftX = Math.sin(tick * 1.2 + i * 0.6) * 18
    const driftY = Math.cos(tick * 1.0 + i * 0.4) * 14
    const isCation = i % 2 === 0
    ions.push(
      <g key={i}>
        <circle cx={baseX + driftX} cy={baseY + driftY} r="9"
          fill={isCation ? sub.cationColor : sub.anionColor} opacity="0.2" />
        <text x={baseX + driftX} y={baseY + driftY + 3} textAnchor="middle"
          fontSize="9" fontWeight="700"
          fill={isCation ? sub.cationColor : sub.anionColor}>
          {sub.ions[isCation ? 0 : 1]}
        </text>
      </g>
    )
  }

  // Undissociated molecules (only matter for non/weak)
  const moleculeCount = sub.count - ionsCount
  const molecules = []
  for (let i = 0; i < Math.min(moleculeCount, 16); i++) {
    const seed = i * 11.7 + pick.charCodeAt(0) * 2.3
    const baseX = beakerL + 30 + ((seed * 17) % (beakerR - beakerL - 60))
    const baseY = beakerTop + 30 + ((seed * 11) % (beakerBot - beakerTop - 50))
    const driftX = Math.sin(tick * 0.8 + i * 0.5 + 1) * 12
    const driftY = Math.cos(tick * 0.7 + i * 0.3) * 10
    molecules.push(
      <g key={'m'+i} opacity="0.6">
        <circle cx={baseX + driftX} cy={baseY + driftY} r="11"
          fill="rgba(180,170,150,0.15)" stroke="rgba(180,170,150,0.4)" strokeWidth="1" />
        <text x={baseX + driftX} y={baseY + driftY + 3} textAnchor="middle"
          fontSize="8" fill="#bbb" fontFamily="monospace">{sub.name}</text>
      </g>
    )
  }

  const stages = ['Choose substance','Dissolve in water','Insert electrodes','Close circuit','Measure brightness']
  const stageIdx = brightness > 0.6 ? 4 : brightness > 0.05 ? 3 : 2

  const ki = KIND_INFO[sub.kind]

  return (
    <ChemShell title="Electrolytes & Non-Electrolytes"
      subtitle="Pick a substance and watch how the bulb brightness depends on the number of free ions in the solution. Strong electrolytes dissociate fully and conduct strongly; non-electrolytes do not dissociate and the bulb stays off."
      type="Conductivity Apparatus"
      equation="Brightness ∝ free-ion concentration"
      tags={[['Electrochemistry','#2c60a0'],['Class 9 Ch.7','#1a6030']]}>
      <DarkPanel padding="0">
        <ControlBar onReset={() => setConc(50)} extra={<InfoChip color={ki.color}>{ki.label}</InfoChip>} />
        <div style={{ padding:'1.25rem' }}>
          {/* Substance picker */}
          <div style={{ display:'flex', gap:'6px', flexWrap:'wrap', marginBottom:'1rem' }}>
            {SUBSTANCES.map(s => (
              <button key={s.id} onClick={() => setPick(s.id)}
                style={{ padding:'5px 12px', borderRadius:'20px', cursor:'pointer',
                  border:`1.5px solid ${pick===s.id ? KIND_INFO[s.kind].color : '#3a3430'}`,
                  background: pick===s.id ? `${KIND_INFO[s.kind].color}20` : '#242220',
                  color: pick===s.id ? KIND_INFO[s.kind].color : '#9a8a7a',
                  fontFamily:'var(--font)', fontSize:'0.78rem', fontWeight:600 }}>
                {s.name}
              </button>
            ))}
          </div>

          <svg viewBox="0 0 560 360" style={{ width:'100%', height:'auto', maxHeight:'440px',
            background:'#15130f', borderRadius:'10px' }}>
            {/* Battery */}
            <rect x="40" y="160" width="60" height="40" rx="4" fill="#322c24"
              stroke="#7060a8" strokeWidth="1.5" />
            <text x="70" y="184" textAnchor="middle" fill="#c8b8f0" fontSize="11" fontWeight="700">9V</text>
            <text x="70" y="148" textAnchor="middle" fill="#9a8a7a" fontSize="9">battery</text>

            {/* Wires */}
            <path d="M 100 170 H 210 V 110" stroke="#888" strokeWidth="2" fill="none" />
            <path d="M 100 190 H 160 V 290" stroke="#888" strokeWidth="2" fill="none" />
            {/* Wire to bulb */}
            <path d="M 210 110 L 280 80" stroke="#888" strokeWidth="2" fill="none" />

            {/* Bulb */}
            <g transform="translate(310 50)">
              <defs>
                <radialGradient id="bulbglow">
                  <stop offset="0" stopColor="#fff099" stopOpacity={brightness} />
                  <stop offset="1" stopColor="#fff099" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="0" cy="0" r="60" fill="url(#bulbglow)" />
              <circle cx="0" cy="0" r="22"
                fill={brightness > 0 ? `rgba(255,240,${Math.round(120 + brightness*100)},${0.3 + brightness*0.7})` : '#222'}
                stroke="#aaa" strokeWidth="1.5" />
              {/* Filament */}
              <path d="M -10 6 Q -7 -2 -3 6 Q 1 -2 5 6 Q 9 -2 13 6"
                fill="none" stroke={brightness > 0.3 ? '#ffcc44' : '#666'}
                strokeWidth={brightness > 0.3 ? 2 : 1.2} />
              <rect x="-8" y="22" width="16" height="8" fill="#777" />
              <text x="0" y="-32" textAnchor="middle" fill="#9a8a7a" fontSize="9">bulb</text>
            </g>

            {/* Wire from bulb down to electrode */}
            <path d="M 340 80 L 410 110" stroke="#888" strokeWidth="2" fill="none" />
            <path d="M 410 110 V 130" stroke="#888" strokeWidth="2" fill="none" />

            {/* Wire to right electrode */}
            <path d="M 160 290 V 310 H 410 V 130" stroke="#888" strokeWidth="2" fill="none" />

            {/* Beaker */}
            <path d={`M ${beakerL} ${beakerTop} V ${beakerBot}
              Q ${beakerL} ${beakerBot+10} ${beakerL+15} ${beakerBot+10}
              L ${beakerR-15} ${beakerBot+10} Q ${beakerR} ${beakerBot+10} ${beakerR} ${beakerBot}
              V ${beakerTop}`}
              fill="rgba(140,180,220,0.12)" stroke="rgba(255,255,255,0.45)" strokeWidth="2" />

            {/* Solution surface */}
            <line x1={beakerL+2} y1={beakerTop+25} x2={beakerR-2} y2={beakerTop+25}
              stroke="rgba(140,180,220,0.5)" strokeWidth="1" />

            {/* Electrodes dipping in */}
            <rect x="207" y="125" width="6" height="160" fill="#aaa" stroke="#666" />
            <text x="210" y="118" textAnchor="middle" fill="#88aaff" fontSize="10" fontWeight="700">−</text>
            <rect x="407" y="125" width="6" height="160" fill="#aaa" stroke="#666" />
            <text x="410" y="118" textAnchor="middle" fill="#ff8888" fontSize="10" fontWeight="700">+</text>

            {/* Molecules + ions */}
            {molecules}
            {ions}

            {/* Substance label */}
            <text x={(beakerL+beakerR)/2} y={beakerBot - 14} textAnchor="middle"
              fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="monospace">
              {sub.name} ({sub.label})
            </text>

            {/* Status readout */}
            <g transform="translate(450 200)">
              <rect x="0" y="0" width="100" height="80" rx="6"
                fill="#242220" stroke="#3a3430" strokeWidth="1" />
              <text x="50" y="18" textAnchor="middle" fill="#9a8a7a" fontSize="9">DISSOCIATION</text>
              <text x="50" y="38" textAnchor="middle" fill={ki.color} fontSize="14" fontWeight="700">
                {Math.round(dissoc * 100)}%
              </text>
              <text x="50" y="56" textAnchor="middle" fill="#9a8a7a" fontSize="9">FREE IONS</text>
              <text x="50" y="72" textAnchor="middle" fill="#c8b8f0" fontSize="12" fontWeight="700"
                fontFamily="monospace">
                {ionsCount}
              </text>
            </g>
          </svg>

          {/* Concentration slider + info */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginTop:'1rem' }}>
            <div style={{ background:'#242220', border:'1px solid #3a3430', borderRadius:'8px',
              padding:'12px 14px' }}>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'12px',
                marginBottom:'6px' }}>
                <span style={{ color:'#c8b090', fontWeight:600 }}>Concentration</span>
                <span style={{ color:ki.color, fontFamily:'var(--mono)' }}>{conc}%</span>
              </div>
              <input type="range" min="0" max="100" value={conc}
                onChange={e => setConc(Number(e.target.value))}
                style={{ width:'100%', accentColor: ki.color }} />
              <div style={{ fontSize:'10px', color:'#7a6a5e', marginTop:'4px' }}>
                More dissolved substance → more potential ions, until saturation.
              </div>
            </div>

            <div style={{ background:'#242220', border:'1px solid #3a3430', borderRadius:'8px',
              padding:'12px 14px' }}>
              <div style={{ fontSize:'10px', color:ki.color, fontWeight:700, marginBottom:'4px' }}>
                {ki.label.toUpperCase()}
              </div>
              <div style={{ fontSize:'11px', color:'#c8b090', lineHeight:1.5 }}>
                {ki.desc}
              </div>
              {sub.ions.length > 0 && (
                <div style={{ fontSize:'10px', color:'#9a8a7a', marginTop:'6px',
                  fontFamily:'var(--mono)' }}>
                  {sub.name} {sub.kind === 'weak' ? '⇌' : '→'} {sub.ions[0]} + {sub.ions[1]}
                </div>
              )}
            </div>
          </div>

          <StageBar stages={stages} current={stageIdx} />
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
