import { useEffect, useRef, useState } from 'react'
import { ChemShell, DarkPanel, ControlBar, InfoChip, Slider } from './_shared'

// Faraday's laws — interactive computation. Pick a metal, set current
// and time → live calculation of mass deposited (m = ZIt). Animation
// shows electrons flowing into the cathode and metal atoms plating onto it.

const METALS = [
  // [symbol, charge n, atomic mass M]
  { sym:'Cu', n:2, M:63.5 },
  { sym:'Ag', n:1, M:108  },
  { sym:'Au', n:3, M:197  },
  { sym:'Zn', n:2, M:65.4 },
  { sym:'Al', n:3, M:27   },
  { sym:'Ni', n:2, M:58.7 },
]
const F = 96500   // Faraday constant — coulombs per mole of electrons

export default function FaradayLab() {
  const [metal,    setMetal]    = useState('Cu')
  const [current,  setCurrent]  = useState(2)    // A
  const [time,     setTime]     = useState(60)   // seconds
  const [running,  setRunning]  = useState(false)
  const [tick,     setTick]     = useState(0)
  const rafRef = useRef(null)

  const M = METALS.find(m => m.sym === metal) || METALS[0]
  const Q     = current * time
  const moles = Q / (M.n * F)
  const mass  = moles * M.M
  const Z     = M.M / (M.n * F)   // electrochemical equivalent

  useEffect(() => {
    let last = performance.now()
    const loop = (now) => {
      if (running) setTick(t => t + (now - last) / 1000)
      last = now
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [running])

  function start() { setRunning(true) }
  function stop()  { setRunning(false) }
  function reset() { setRunning(false); setTick(0); setMetal('Cu'); setCurrent(2); setTime(60) }

  // Plating thickness grows with simulated time
  const plate = Math.min(50, tick * 4)

  return (
    <ChemShell title="Faraday's Laws of Electrolysis"
      subtitle="Faraday discovered that the mass deposited at an electrode is proportional to the electric charge passed (Q = I × t), and that 96 500 C of charge always deposits exactly one mole of electrons. Pick a metal, set the current and time, and watch the mass calculation live."
      type="Electrochemistry"
      equation="m  =  Z × I × t       Q  =  I × t       1 Faraday  =  96 500 C  =  1 mol e⁻"
      tags={[["Faraday's Laws",'#5040a0'],['Electrochemistry','#a07030'],['Class 9 Ch.7','#1a6030']]}
      procedure={[
        { step:1, emoji:'🔧', title:'Pick a metal', text:'Choose Cu, Ag, Au, Zn, Al or Ni — each has its own n (charge) and M (molar mass).' },
        { step:2, emoji:'🔋', title:'Set current and time', text:'Slide I (amperes) and t (seconds). The total charge Q = I × t.' },
        { step:3, emoji:'🧮', title:'Compute mass', text:'mass = (Q × M) ÷ (n × F).  F = 96 500 C/mol.' },
        { step:4, emoji:'⚖️', title:'Check the second law', text:'Same Q through different solutions deposits masses in the ratio of their equivalent masses (M ÷ n).' },
      ]}>
      <DarkPanel padding="0">
        <ControlBar onStart={start} onStop={stop} onReset={reset} running={running} />
        <div style={{ padding:'1.25rem' }}>
          <div style={{ display:'flex', gap:'6px', flexWrap:'wrap', marginBottom:'10px' }}>
            {METALS.map(m => (
              <button key={m.sym} onClick={() => setMetal(m.sym)}
                style={{ padding:'5px 12px', borderRadius:'18px', cursor:'pointer',
                  border:`1.5px solid ${metal===m.sym ? '#7060a8' : '#3a3430'}`,
                  background: metal===m.sym ? 'rgba(112,96,168,0.15)' : '#242220',
                  color: metal===m.sym ? '#c8b8f0' : '#9a8a7a',
                  fontSize:'12px', fontWeight:600 }}>
                {m.sym} <span style={{ opacity:0.6, fontSize:'10px' }}>n={m.n}</span>
              </button>
            ))}
          </div>

          <Slider label="Current (I)"  value={current} min={0.1} max={10}   step={0.1} unit="A"
            onChange={setCurrent} color="#88c8ff" />
          <Slider label="Time (t)"     value={time}    min={5}   max={3600} step={5}   unit="s"
            onChange={setTime}    color="#e6a070" />

          <div style={{ display:'grid', gridTemplateColumns:'1fr 240px', gap:'1.25rem',
            marginTop:'10px' }}>
            {/* Cell visualisation */}
            <svg viewBox="0 0 460 240" style={{ width:'100%', height:'auto', maxHeight:'320px',
              background:'#0e0d0a', borderRadius:'10px' }}>
              {/* Beaker */}
              <path d="M 60 50 L 60 200 Q 60 215 75 215 L 385 215 Q 400 215 400 200 L 400 50"
                fill="rgba(120,180,220,0.05)" stroke="#88c8ff" strokeWidth="1.4" />

              {/* Electrolyte — labeled as M(n+) salt solution */}
              <text x="230" y="40" textAnchor="middle" fontSize="11" fill="#88c8ff" letterSpacing="2">
                {M.sym}{M.n > 1 ? <tspan baselineShift="super" fontSize="8">{M.n}+</tspan> : '⁺'} salt solution
              </text>

              {/* Anode (+) */}
              <rect x="120" y="60" width="30" height="140" fill="#a04030" />
              <text x="135" y="55"  textAnchor="middle" fontSize="11" fontWeight="700" fill="#e6a070">+</text>
              <text x="135" y="225" textAnchor="middle" fontSize="9"  fill="#9a8a7a">anode (loses {M.sym})</text>

              {/* Cathode (−) with plating layer */}
              <rect x="310" y="60" width="30" height="140" fill="#5a6878" />
              <rect x={310 - plate * 0.3} y="60" width={30 + plate * 0.6} height="140"
                fill="#c8b890" opacity="0.8" />
              <text x="325" y="55"  textAnchor="middle" fontSize="11" fontWeight="700" fill="#88c8ff">−</text>
              <text x="325" y="225" textAnchor="middle" fontSize="9"  fill="#9a8a7a">cathode (gets plated)</text>

              {/* Wires + battery */}
              <line x1="135" y1="60"  x2="135" y2="20"  stroke="#88c8ff" strokeWidth="1.5" />
              <line x1="135" y1="20"  x2="325" y2="20"  stroke="#88c8ff" strokeWidth="1.5" />
              <line x1="325" y1="20"  x2="325" y2="60"  stroke="#88c8ff" strokeWidth="1.5" />
              <rect x="210" y="10" width="40" height="20" fill="#242220" stroke="#7a6a5e" />
              <text x="230" y="24" textAnchor="middle" fontSize="9" fill="#e6a070">⎓ {current.toFixed(1)} A</text>

              {/* Cations migrating to cathode */}
              {running && Array.from({ length: 6 }, (_, i) => {
                const phase = (tick * 0.6 + i * 0.16) % 1
                const cx = 160 + phase * 140
                const cy = 130 + Math.sin(tick * 1.5 + i) * 20
                return (
                  <g key={i}>
                    <circle cx={cx} cy={cy} r="6" fill="#e6a070" />
                    <text x={cx} y={cy + 3} textAnchor="middle" fontSize="7" fontWeight="700"
                      fill="#fff">{M.sym}</text>
                  </g>
                )
              })}

              {/* Electrons flowing through wire */}
              {running && Array.from({ length: 4 }, (_, i) => {
                const phase = (tick * 0.5 + i * 0.25) % 1
                let x = 135 + phase * 190, y = 20
                if (phase > 0.5) { x = 135; y = 60 - (phase - 0.5) * 80 }
                return <circle key={'e'+i} cx={x} cy={y} r="3" fill="#88aaff" />
              })}
            </svg>

            {/* Live results */}
            <div style={{ background:'#1c1a18', border:'1px solid #3a3430', borderRadius:'10px',
              padding:'12px' }}>
              <div style={{ fontSize:'10px', color:'#9a8a7a', letterSpacing:'1px', marginBottom:'8px' }}>
                LIVE CALCULATION
              </div>
              {[
                ['Charge Q = I·t',       `${Q.toFixed(1)} C`,           '#88c8ff'],
                ['Faraday F',             `96 500 C/mol`,                '#7a6a5e'],
                ['Charge per ion (n)',    `${M.n}`,                      '#7a6a5e'],
                ['Molar mass M',          `${M.M} g/mol`,                '#7a6a5e'],
                ['Eq. mass  M/n',         `${(M.M/M.n).toFixed(2)} g`,   '#a888d8'],
                ['Z = M/(n·F)',           `${(Z * 1000).toFixed(4)} mg/C`, '#e6a070'],
                ['Moles deposited',       `${moles.toExponential(2)} mol`, '#9a8a7a'],
                ['Mass deposited',        `${mass < 0.01 ? (mass*1000).toFixed(2)+' mg' : mass.toFixed(3)+' g'}`, '#88ee88'],
              ].map(([k, v, c]) => (
                <div key={k} style={{ display:'flex', justifyContent:'space-between',
                  fontSize:'11px', padding:'3px 0', color:c, fontFamily:'var(--mono)' }}>
                  <span style={{ opacity:0.85 }}>{k}</span>
                  <span style={{ fontWeight:700 }}>{v}</span>
                </div>
              ))}
              <hr style={{ border:'none', borderTop:'1px solid #3a3430', margin:'10px 0' }} />
              <div style={{ fontSize:'10px', color:'#9a8a7a', lineHeight:1.6 }}>
                {(Q / F).toFixed(2)} Faraday(s) of charge passed.
              </div>
            </div>
          </div>

          <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', marginTop:'1rem' }}>
            <InfoChip color="#88aaff">e⁻ flow in wire</InfoChip>
            <InfoChip color="#e6a070">{M.sym}{'⁺'.repeat(0)}{M.n > 1 ? '^'+M.n+'+' : '⁺'} ions in solution</InfoChip>
            <InfoChip color="#88ee88">m = Z I t</InfoChip>
            <InfoChip color="#5040a0">1 F = 96 500 C = 1 mol e⁻</InfoChip>
          </div>
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
