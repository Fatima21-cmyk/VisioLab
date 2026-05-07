import { useEffect, useRef, useState } from 'react'
import { ChemShell, DarkPanel, ControlBar, InfoChip } from './_shared'

// Electronic configuration: pick an element, watch electrons fill the
// shells K → L → M → N from inside out, with running 2n² capacity check.

const ELEMENTS = [
  { Z:1,  symbol:'H',  name:'Hydrogen',  mass:1   },
  { Z:2,  symbol:'He', name:'Helium',    mass:4   },
  { Z:6,  symbol:'C',  name:'Carbon',    mass:12  },
  { Z:7,  symbol:'N',  name:'Nitrogen',  mass:14  },
  { Z:8,  symbol:'O',  name:'Oxygen',    mass:16  },
  { Z:11, symbol:'Na', name:'Sodium',    mass:23  },
  { Z:12, symbol:'Mg', name:'Magnesium', mass:24  },
  { Z:13, symbol:'Al', name:'Aluminium', mass:27  },
  { Z:17, symbol:'Cl', name:'Chlorine',  mass:35.5 },
  { Z:18, symbol:'Ar', name:'Argon',     mass:40  },
  { Z:19, symbol:'K',  name:'Potassium', mass:39  },
  { Z:20, symbol:'Ca', name:'Calcium',   mass:40  },
]

// 9th-class capacities: K=2, L=8, M=8 (until Ca), N=2
const CAPACITY = [2, 8, 8, 2]

function buildConfig(Z) {
  const conf = []
  let left = Z
  for (let i = 0; i < CAPACITY.length && left > 0; i++) {
    const take = Math.min(left, CAPACITY[i])
    conf.push(take); left -= take
  }
  return conf
}

const SHELL_RADII = [50, 85, 120, 155]
const SHELL_NAMES = ['K','L','M','N']

export default function ElectronConfigLab() {
  const [el,      setEl]      = useState('Na')
  const [filled,  setFilled]  = useState(0)   // number of electrons currently shown
  const [running, setRunning] = useState(false)
  const [tick,    setTick]    = useState(0)
  const rafRef    = useRef(null)
  const fillRef   = useRef(null)

  const element = ELEMENTS.find(e => e.symbol === el) || ELEMENTS[0]
  const conf    = buildConfig(element.Z)
  const cx = 200, cy = 175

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

  useEffect(() => () => clearInterval(fillRef.current), [])

  function start() {
    clearInterval(fillRef.current)
    setRunning(true)
    setFilled(0)
    let i = 0
    fillRef.current = setInterval(() => {
      i += 1
      setFilled(i)
      if (i >= element.Z) {
        clearInterval(fillRef.current)
        setRunning(false)
      }
    }, 280)
  }

  function stop() {
    clearInterval(fillRef.current)
    setRunning(false)
  }

  function reset() {
    clearInterval(fillRef.current)
    setRunning(false)
    setFilled(0)
  }

  // Build current displayed shells based on filled count
  const displayed = []
  let remaining = filled
  for (let s = 0; s < conf.length; s++) {
    const cap  = conf[s]
    const here = Math.min(remaining, cap)
    displayed.push(here)
    remaining -= here
  }

  // Make electron positions
  const electrons = []
  for (let s = 0; s < displayed.length; s++) {
    const n = displayed[s]
    if (!n) continue
    const r = SHELL_RADII[s]
    const speed = 0.8 / Math.sqrt(s + 1)
    for (let i = 0; i < n; i++) {
      const angle = (i / Math.max(n,2)) * Math.PI * 2 + tick * speed
      electrons.push({
        x: cx + Math.cos(angle) * r,
        y: cy + Math.sin(angle) * r,
        shell: s,
      })
    }
  }

  const valence = displayed.length > 0 ? displayed[displayed.length - 1] : 0
  const isNoble = ['He','Ne','Ar','Kr','Xe','Rn'].includes(element.symbol)

  return (
    <ChemShell title="Electronic Configuration — Filling Shells"
      subtitle="Electrons fill the lowest-energy shell first. Each shell n holds at most 2n² electrons. The outermost shell electrons are valence electrons — they decide an atom's chemistry."
      type="Atomic Structure"
      equation="Maximum electrons in shell n = 2n²        Order:  K → L → M → N"
      tags={[['2n² Rule','#5040a0'],['Valence Electrons','#a07030'],['Class 9 Ch.2','#1a6030']]}
      procedure={[
        { step:1, emoji:'🧪', title:'Pick an element', text:'Click any element below — its atomic number Z = number of electrons.' },
        { step:2, emoji:'▶️', title:'Fill', text:'Press ▶ Start. Electrons drop into K (max 2), then L (max 8), then M (8 for class-9 elements), then N (2 for K, Ca).' },
        { step:3, emoji:'🛑', title:'Capacity rule', text:'A shell never goes beyond 2n²: K=2, L=8, M=18 (8 in 9th class), N=32 (2 here).' },
        { step:4, emoji:'🌟', title:'Valence shell', text:'Look at the outermost shell — those are the valence electrons; they control bonding and reactivity.' },
        { step:5, emoji:'🟪', title:'Noble gases', text:'He, Ne, Ar have full outer shells → unreactive. Every other atom reacts to reach a full outer shell.' },
      ]}>
      <DarkPanel padding="0">
        <ControlBar onStart={start} onStop={stop} onReset={reset} running={running} />
        <div style={{ padding:'1.25rem' }}>
          <div style={{ display:'flex', gap:'6px', flexWrap:'wrap', marginBottom:'1rem' }}>
            {ELEMENTS.map(e => (
              <button key={e.symbol} onClick={() => { setEl(e.symbol); reset() }}
                style={{ padding:'5px 12px', borderRadius:'20px', cursor:'pointer',
                  border:`1.5px solid ${el===e.symbol ? '#7060a8' : '#3a3430'}`,
                  background: el===e.symbol ? 'rgba(112,96,168,0.15)' : '#242220',
                  color: el===e.symbol ? '#c8b8f0' : '#9a8a7a',
                  fontFamily:'var(--font)', fontSize:'0.74rem', fontWeight:600 }}>
                {e.symbol} <span style={{ opacity:0.6, fontSize:'10px' }}>{e.Z}</span>
              </button>
            ))}
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 240px', gap:'1.25rem',
            alignItems:'start' }}>
            <svg viewBox="0 0 400 350" style={{ width:'100%', height:'auto', maxHeight:'440px',
              background:'#0e0d0a', borderRadius:'10px' }}>
              {/* Shells with capacity labels */}
              {SHELL_RADII.map((r, i) => {
                const cap = CAPACITY[i]
                const here = displayed[i] || 0
                const full = here === cap
                return (
                  <g key={i}>
                    <circle cx={cx} cy={cy} r={r} fill="none"
                      stroke={full ? '#88ee88' : 'rgba(120,110,100,0.35)'}
                      strokeWidth={full ? 1.4 : 0.8}
                      strokeDasharray={full ? '0' : '2,4'} />
                    <text x={cx + r + 4} y={cy - r + 14} fontSize="9"
                      fill={full ? '#88ee88' : '#7a6a5e'} fontWeight="600">
                      {SHELL_NAMES[i]} {here}/{cap}
                    </text>
                  </g>
                )
              })}

              {/* Nucleus */}
              <circle cx={cx} cy={cy} r="22" fill="#a03030" />
              <text x={cx} y={cy + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">
                {element.symbol}
              </text>

              {/* Electrons */}
              {electrons.map((e, i) => (
                <g key={i}>
                  <circle cx={e.x} cy={e.y} r="5" fill="#88aaff" stroke="#fff" strokeWidth="0.6" />
                </g>
              ))}

              {/* Info */}
              <text x="20" y="20" fontSize="10" fill="#9a8a7a">
                Z = {element.Z} ({element.name})  ·  Mass ≈ {element.mass}
              </text>
              <text x="20" y="36" fontSize="13" fill="#c8b090" fontFamily="monospace" fontWeight="700">
                Configuration: {displayed.join(', ') || '—'}
              </text>
              <text x="20" y={350 - 8} fontSize="9" fill="#7a6a5e">
                Filled {filled} / {element.Z} electrons
              </text>
            </svg>

            <div style={{ background:'#1c1a18', border:'1px solid #3a3430', borderRadius:'10px',
              padding:'12px' }}>
              <div style={{ fontSize:'10px', color:'#9a8a7a', letterSpacing:'1px', marginBottom:'8px' }}>
                SHELL FILL
              </div>
              {SHELL_NAMES.map((s, i) => {
                const cap = CAPACITY[i]
                const here = displayed[i] || 0
                const pct = (here / cap) * 100
                return (
                  <div key={s} style={{ marginBottom:'8px' }}>
                    <div style={{ display:'flex', justifyContent:'space-between', fontSize:'10px',
                      color:'#c8b090', marginBottom:'3px', fontFamily:'var(--mono)' }}>
                      <span>{s} (n={i+1}, max {cap})</span>
                      <span>{here}/{cap}</span>
                    </div>
                    <div style={{ height:'6px', background:'#3a3430', borderRadius:'3px', overflow:'hidden' }}>
                      <div style={{ height:'100%', width:`${pct}%`,
                        background: here === cap ? '#88ee88' : '#88aaff',
                        transition:'width 0.3s' }} />
                    </div>
                  </div>
                )
              })}
              <hr style={{ border:'none', borderTop:'1px solid #3a3430', margin:'10px 0' }} />
              <div style={{ fontSize:'11px', color:'#c8b090' }}>
                Valence electrons: <b style={{ color:'#ffd590' }}>{valence}</b>
              </div>
              <div style={{ fontSize:'10px', color: isNoble ? '#88ee88' : '#9a8a7a',
                marginTop:'4px', lineHeight:1.5 }}>
                {isNoble
                  ? '🟢 Outer shell full → noble gas, unreactive.'
                  : `Will react to reach a full outer shell (${valence < 4 ? 'lose '+valence : valence > 4 ? 'gain '+(8-valence) : 'share'} electrons).`}
              </div>
            </div>
          </div>

          <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', marginTop:'1rem' }}>
            <InfoChip color="#88aaff">Electron (−)</InfoChip>
            <InfoChip color="#a03030">Nucleus (+)</InfoChip>
            <InfoChip color="#88ee88">Full shell</InfoChip>
            <InfoChip color="#5040a0">Rule: max 2n² per shell</InfoChip>
          </div>
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
