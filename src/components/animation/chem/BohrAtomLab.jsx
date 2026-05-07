import { useState, useEffect, useRef } from 'react'
import { ChemShell, DarkPanel, ControlBar, InfoChip } from './_shared'

// Bohr atomic model: nucleus surrounded by quantised electron shells.
// Electrons orbit at fixed radii; clicking "Excite" promotes an electron
// to a higher shell; "Emit" makes it fall back, releasing a photon at
// the correct wavelength. Spectrum lines accumulate.

// Element selector — show electron configuration in shells K, L, M, N (max 2,8,18,8)
const ELEMENTS = [
  { Z:1,  symbol:'H',  name:'Hydrogen',  conf:[1] },
  { Z:6,  symbol:'C',  name:'Carbon',    conf:[2,4] },
  { Z:8,  symbol:'O',  name:'Oxygen',    conf:[2,6] },
  { Z:11, symbol:'Na', name:'Sodium',    conf:[2,8,1] },
  { Z:17, symbol:'Cl', name:'Chlorine',  conf:[2,8,7] },
  { Z:20, symbol:'Ca', name:'Calcium',   conf:[2,8,8,2] },
]

// Hydrogen Balmer series transitions (visible)
const TRANSITIONS = [
  { from:3, to:2, wavelength:656, label:'Hα', color:'#ee5555' },   // red
  { from:4, to:2, wavelength:486, label:'Hβ', color:'#55ddff' },   // cyan
  { from:5, to:2, wavelength:434, label:'Hγ', color:'#7766ee' },   // violet
  { from:6, to:2, wavelength:410, label:'Hδ', color:'#aa55ee' },   // deep violet
]

const SHELL_RADII = [55, 90, 125, 160]   // K, L, M, N
const SHELL_NAMES = ['K','L','M','N']

// Convert wavelength (nm) → display colour
function wlColor(nm) {
  if (nm < 420) return '#7766ee'
  if (nm < 470) return '#55ddff'
  if (nm < 510) return '#55ee99'
  if (nm < 560) return '#bbee55'
  if (nm < 600) return '#ffdd55'
  if (nm < 650) return '#ff9955'
  return '#ee5555'
}

export default function BohrAtomLab({ initialElement } = {}) {
  const validInitial = ELEMENTS.some(e => e.symbol === initialElement)
    ? initialElement
    : 'H'
  const [el,    setEl]    = useState(validInitial)
  const [tick,  setTick]  = useState(0)
  const [excitedShell, setExcitedShell] = useState(null) // shell index electron is currently in (above ground)
  const [emissions, setEmissions] = useState([])
  const [photons,   setPhotons]   = useState([])
  const rafRef = useRef(null)

  const element = ELEMENTS.find(e => e.symbol === el) || ELEMENTS[0]
  const cx = 220, cy = 175

  useEffect(() => {
    let last = performance.now()
    const step = (now) => {
      setTick(t => t + (now - last) / 1000)
      last = now
      // age photons
      setPhotons(prev => prev
        .map(p => ({ ...p, age: p.age + 0.016 }))
        .filter(p => p.age < 1.5))
      rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  function excite() {
    if (element.symbol !== 'H') {
      // For non-H, just promote one outermost electron up by one shell
      const outer = element.conf.length - 1
      setExcitedShell(Math.min(outer + 2, SHELL_RADII.length - 1))
      return
    }
    // For H, send electron to a random higher shell (n=3..6)
    const target = 3 + Math.floor(Math.random() * 4)
    setExcitedShell(target - 1)   // 0-indexed
  }

  function emit() {
    if (excitedShell == null) return
    const fromN = excitedShell + 1
    const toN   = element.symbol === 'H' ? 2 : Math.max(1, element.conf.length)
    if (fromN <= toN) { setExcitedShell(null); return }
    // Pick the matching transition (Hydrogen Balmer)
    let t = TRANSITIONS.find(tr => tr.from === fromN && tr.to === toN)
    if (!t) {
      // approximate using 1/λ = R(1/n1² - 1/n2²)
      const wl = Math.round(1.0974e-2 ** -1 / (1/(toN*toN) - 1/(fromN*fromN)))
      t = { from:fromN, to:toN, wavelength: Math.round(wl), label:`${fromN}→${toN}`, color: wlColor(wl) }
    }
    setEmissions(prev => [...prev.slice(-9), { ...t, time: Date.now() }])
    // Spawn a photon
    setPhotons(prev => [...prev, {
      id: Date.now() + Math.random(),
      angle: Math.random() * Math.PI * 2,
      color: t.color,
      wavelength: t.wavelength,
      age: 0,
    }])
    setExcitedShell(toN - 1)
  }

  function reset() {
    setExcitedShell(null)
    setEmissions([])
    setPhotons([])
  }

  // Build electron list with current configuration, marking the excited one
  const electrons = []
  let groundConf = element.conf.slice()
  if (excitedShell != null && element.symbol === 'H') {
    groundConf = []                                 // H has only 1 electron
    groundConf[excitedShell] = 1
  } else if (excitedShell != null) {
    // Move one electron from outermost ground shell to excitedShell
    const outerIdx = element.conf.length - 1
    groundConf[outerIdx] = Math.max(0, groundConf[outerIdx] - 1)
    while (groundConf.length <= excitedShell) groundConf.push(0)
    groundConf[excitedShell] = (groundConf[excitedShell] || 0) + 1
  }
  for (let s = 0; s < groundConf.length; s++) {
    const n = groundConf[s] || 0
    if (n === 0) continue
    const r = SHELL_RADII[s] || (SHELL_RADII[SHELL_RADII.length - 1] + 30 * (s - SHELL_RADII.length + 1))
    const speed = 1.5 / Math.sqrt(s + 1)
    for (let i = 0; i < n; i++) {
      const angle = (i / n) * Math.PI * 2 + tick * speed
      electrons.push({
        x: cx + Math.cos(angle) * r,
        y: cy + Math.sin(angle) * r,
        excited: s === excitedShell,
        shell: s,
      })
    }
  }

  return (
    <ChemShell title="Bohr Atomic Model"
      subtitle="Electrons orbit the nucleus only at fixed energy levels (shells K, L, M, N…). Promoting an electron with energy and letting it fall back releases a photon of definite colour — this is the origin of atomic emission spectra."
      type="Atomic Structure"
      equation="ΔE = E_high − E_low = hν     (1/λ = R(1/n₁² − 1/n₂²))"
      tags={[['Bohr Model','#5040a0'],['Quantum','#a07030'],['Class 9 Ch.2','#1a6030']]}
      procedure={[
        { step:1, emoji:'🧪', title:'Choose an element', text:'Pick H, Na, Cl, Ca etc. Electrons fill shells from inside out: 2 in K, then up to 8 in L, then up to 8 (or 18) in M.' },
        { step:2, emoji:'⚡', title:'Excite an electron', text:'Pump in energy (heat or light). An electron jumps from its ground-state shell up to a higher shell.' },
        { step:3, emoji:'💡', title:'Emission', text:'The excited electron falls back, releasing a photon. The colour depends on which shells it falls between.' },
        { step:4, emoji:'🌈', title:'Atomic spectrum', text:'For hydrogen the visible Balmer series gives Hα (656 nm, red), Hβ (486 nm, cyan), Hγ (434 nm, violet), Hδ (410 nm, violet).' },
        { step:5, emoji:'✅', title:'Why this matters', text:'Quantised orbits explain why atoms emit only certain colours. Modern quantum mechanics replaced fixed orbits with probability clouds, but Bohr’s shell idea still works for predicting valence behaviour.' },
      ]}>
      <DarkPanel padding="0">
        <ControlBar onReset={reset} extra={
          <>
            <button className="btn primary" onClick={excite}
              style={{ fontSize:'0.8rem', padding:'6px 14px' }}>⚡ Excite</button>
            <button className="btn" onClick={emit} disabled={excitedShell == null}
              style={{ fontSize:'0.8rem', padding:'6px 14px',
                color:'#c8b090', borderColor:'#5a4a38' }}>💡 Emit</button>
          </>
        } />
        <div style={{ padding:'1.25rem' }}>
          <div style={{ display:'flex', gap:'6px', flexWrap:'wrap', marginBottom:'1rem' }}>
            {ELEMENTS.map(e => (
              <button key={e.symbol} onClick={() => { setEl(e.symbol); setExcitedShell(null) }}
                style={{ padding:'5px 14px', borderRadius:'20px', cursor:'pointer',
                  border:`1.5px solid ${el===e.symbol ? '#7060a8' : '#3a3430'}`,
                  background: el===e.symbol ? 'rgba(112,96,168,0.15)' : '#242220',
                  color: el===e.symbol ? '#c8b8f0' : '#9a8a7a',
                  fontFamily:'var(--font)', fontSize:'0.78rem', fontWeight:600 }}>
                {e.symbol} <span style={{ fontSize:'10px', opacity:0.7 }}>({e.Z})</span>
              </button>
            ))}
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 240px', gap:'1.25rem',
            alignItems:'start' }}>
            <svg viewBox="0 0 440 350" style={{ width:'100%', height:'auto', maxHeight:'420px',
              background:'#0e0d0a', borderRadius:'10px' }}>
              {/* Shells */}
              {SHELL_RADII.map((r, i) => (
                <circle key={i} cx={cx} cy={cy} r={r} fill="none"
                  stroke={i === excitedShell ? '#c8b8f0' : 'rgba(120,110,100,0.35)'}
                  strokeWidth={i === excitedShell ? 1.5 : 0.8}
                  strokeDasharray={i === excitedShell ? '4,3' : '2,4'} />
              ))}
              {/* Shell labels */}
              {SHELL_RADII.map((r, i) => (
                <text key={i} x={cx + r + 4} y={cy + 4} fontSize="9" fill="#7a6a5e"
                  fontWeight="600">
                  {SHELL_NAMES[i]} (n={i+1})
                </text>
              ))}
              {/* Nucleus */}
              <circle cx={cx} cy={cy} r="20" fill="#a03030" />
              <text x={cx} y={cy + 5} textAnchor="middle" fontSize="14" fontWeight="700"
                fill="#fff">{element.symbol}</text>

              {/* Photons */}
              {photons.map(p => {
                const dist = p.age * 240
                const px = cx + Math.cos(p.angle) * dist
                const py = cy + Math.sin(p.angle) * dist
                return (
                  <g key={p.id}>
                    <circle cx={px} cy={py} r="5" fill={p.color}
                      opacity={Math.max(0, 1 - p.age / 1.5)} />
                    <circle cx={px} cy={py} r={9 + p.age * 6} fill="none"
                      stroke={p.color} strokeWidth="1"
                      opacity={Math.max(0, 0.5 - p.age / 1.5)} />
                  </g>
                )
              })}

              {/* Electrons */}
              {electrons.map((e, i) => (
                <g key={i}>
                  <circle cx={e.x} cy={e.y} r={e.excited ? 7 : 5}
                    fill={e.excited ? '#c8b8f0' : '#88aaff'}
                    stroke={e.excited ? '#fff' : 'none'} strokeWidth={e.excited ? 1.5 : 0} />
                  {e.excited && (
                    <circle cx={e.x} cy={e.y} r="11" fill="none" stroke="#c8b8f0"
                      strokeWidth="0.8" opacity="0.6" />
                  )}
                </g>
              ))}

              {/* Configuration text */}
              <text x="20" y="20" fontSize="11" fill="#9a8a7a">
                Configuration:
              </text>
              <text x="20" y="36" fontSize="13" fill="#c8b090" fontFamily="monospace"
                fontWeight="700">
                {element.conf.join(', ')}
              </text>

              <text x="20" y={cy + 165} fontSize="10" fill="#7a6a5e">
                Z = {element.Z} ({element.name})
              </text>
            </svg>

            {/* Spectrum panel */}
            <div>
              <div style={{ background:'#1c1a18', border:'1px solid #3a3430', borderRadius:'10px',
                padding:'10px', marginBottom:'10px' }}>
                <div style={{ fontSize:'10px', color:'#9a8a7a', letterSpacing:'1px',
                  marginBottom:'8px' }}>EMISSION SPECTRUM</div>
                <div style={{ background:'#000', border:'1px solid #2a2420', borderRadius:'4px',
                  padding:'4px', minHeight:'40px', position:'relative' }}>
                  {/* Spectrum gradient backdrop */}
                  <div style={{ position:'absolute', inset:'4px', borderRadius:'2px',
                    background:'linear-gradient(to right, #2a0044 0%, #4400aa 12%, #0066ff 25%, #00cccc 38%, #00ee00 50%, #cccc00 62%, #ee6600 75%, #cc0000 90%, #440000 100%)',
                    opacity:0.15 }} />
                  {/* Lines */}
                  {emissions.map((em, i) => {
                    // Map 380..720 nm to 0..100 %
                    const pct = Math.max(0, Math.min(100, (em.wavelength - 380) / (720 - 380) * 100))
                    return (
                      <div key={i} style={{ position:'absolute', top:'4px', bottom:'4px',
                        left:`${pct}%`, width:'2px', background: em.color,
                        boxShadow:`0 0 8px ${em.color}` }} />
                    )
                  })}
                </div>
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:'8px',
                  color:'#7a6a5e', marginTop:'2px' }}>
                  <span>380 nm</span><span>550</span><span>720 nm</span>
                </div>
              </div>

              <div style={{ background:'#242220', border:'1px solid #3a3430', borderRadius:'8px',
                padding:'10px 12px' }}>
                <div style={{ fontSize:'10px', color:'#9a8a7a', marginBottom:'6px' }}>
                  RECENT TRANSITIONS
                </div>
                {emissions.length === 0 ? (
                  <div style={{ fontSize:'10px', color:'#7a6a5e', fontStyle:'italic' }}>
                    Click ⚡ Excite then 💡 Emit
                  </div>
                ) : emissions.slice(-5).reverse().map((em, i) => (
                  <div key={i} style={{ display:'flex', justifyContent:'space-between',
                    fontSize:'10px', color:'#c8b090', fontFamily:'var(--mono)', padding:'2px 0' }}>
                    <span>n={em.from} → n={em.to}</span>
                    <span style={{ color: em.color }}>{em.wavelength} nm {em.label || ''}</span>
                  </div>
                ))}
              </div>

              {excitedShell != null && (
                <div style={{ marginTop:'8px' }}>
                  <InfoChip color="#c8b8f0">
                    Electron in shell {SHELL_NAMES[excitedShell] || `n=${excitedShell+1}`} (excited)
                  </InfoChip>
                </div>
              )}
            </div>
          </div>
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
