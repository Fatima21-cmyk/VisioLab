import { useState, useEffect, useRef } from 'react'
import { ChemShell, DarkPanel, ControlBar, StageBar, InfoChip } from './_shared'

// Magnesium ribbon held in tongs over a bunsen flame. As the ribbon
// ignites, a brilliant white flame appears above it, accompanied by
// scattered O₂ molecules being consumed. White MgO ash drops away below.

export default function MgCombustionLab() {
  const [running, setRunning] = useState(false)
  const [t, setT]             = useState(0)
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
        const next = Math.min(1, prev + dt * 0.10)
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

  // Phases: 0..0.15 prep / heating, 0.15..0.7 burning brightly, 0.7..1 ash
  const heating = t < 0.15
  const burning = t >= 0.15 && t < 0.78
  const ashing  = t >= 0.78

  // Ribbon position — gradually consumed from the bottom up
  const ribbonTop    = 90
  const ribbonBottom = 250 - (burning || ashing ? (Math.min(t, 0.85) - 0.15) * 200 : 0)

  // Flame
  const flameRadius = burning ? 35 + Math.sin(tick * 8) * 6 : 0
  const flameY = ribbonBottom - 5

  // O₂ molecules drifting in
  const oxygens = []
  if (burning) {
    for (let i = 0; i < 8; i++) {
      const ang = i / 8 * Math.PI * 2
      const dist = 90 - ((tick * 50 + i * 10) % 80)
      const ox = 250 + Math.cos(ang) * dist
      const oy = flameY + Math.sin(ang) * dist * 0.7
      oxygens.push(<g key={i} opacity={dist / 90}>
        <circle cx={ox} cy={oy} r="6" fill="rgba(255,100,100,0.25)" />
        <text x={ox} y={oy + 3} textAnchor="middle" fontSize="8" fontWeight="700"
          fill="#ff8888">O₂</text>
      </g>)
    }
  }

  // White MgO ash particles falling
  const ash = []
  if (burning || ashing) {
    for (let i = 0; i < 15; i++) {
      const phase = ((tick * 0.6 + i * 0.13) % 1)
      const ax = 240 + ((i * 17) % 60) - 30 + Math.sin(tick + i) * 4
      const ay = flameY + 30 + phase * 200
      if (ay < 320) {
        ash.push(<rect key={i} x={ax - 2} y={ay - 2} width="4" height="4"
          fill="#fafafa" opacity={1 - phase} />)
      }
    }
  }

  // Pile of MgO at the bottom (grows)
  const ashPileH = ashing ? Math.min(40, (t - 0.78) * 200) : burning ? Math.min(20, (t - 0.15) * 30) : 0

  // Bright flash overlay (white halo around the flame)
  const halo = burning ? Math.sin(tick * 12) * 0.2 + 0.7 : 0

  const stages = ['Mg ribbon ready','Ignition (~650 °C)','Brilliant white flame','MgO ash falling','Reaction complete']
  const stageIdx = !running && t === 0 ? 0
                 : heating ? 1
                 : t < 0.55 ? 2
                 : t < 0.92 ? 3 : 4

  return (
    <ChemShell title="Burning of Magnesium"
      subtitle="A strip of magnesium ribbon held with tongs ignites in air at about 650 °C and burns at ~2500 °C with a brilliant ultraviolet-rich white flame. White magnesium-oxide ash falls away below."
      type="Synthesis · Combustion"
      equation="2 Mg(s) + O₂(g) → 2 MgO(s)     ΔH = −1204 kJ/mol"
      tags={[['Synthesis','#a03030'],['Combustion','#5040a0'],['Class 9 Ch.8','#1a6030'],['Exothermic','#2c60a0']]}
      procedure={[
        { step:1, emoji:'⚠️', title:'Eye protection', text:'Never look directly at burning Mg — the UV-rich flame can damage retinas. Use safety goggles or view through dark glass.' },
        { step:2, emoji:'🧪', title:'Hold the ribbon with tongs', text:'A 5 cm strip of clean shiny magnesium. Any oxide layer will slow ignition.' },
        { step:3, emoji:'🔥', title:'Ignite in a Bunsen flame', text:'Once it catches, remove from the burner — the metal continues to burn on its own.' },
        { step:4, emoji:'🤍', title:'Collect the ash', text:'Hold a white tile or watch glass underneath. White powdery MgO accumulates.' },
        { step:5, emoji:'💧', title:'Test with water', text:'Add a few drops of water to the MgO ash → forms Mg(OH)₂ → litmus turns blue (basic oxide).' },
      ]}>
      <DarkPanel padding="0">
        <ControlBar onStart={start} onReset={reset} running={running} extra={
          <InfoChip color={burning ? '#ff8866' : '#9a8a7a'}>
            T ≈ {burning ? '2500' : heating ? '650' : '20'} °C
          </InfoChip>
        } />
        <div style={{ padding:'1.25rem' }}>
          <svg viewBox="0 0 500 360" style={{ width:'100%', height:'auto', maxHeight:'420px',
            background:'#0e0d0a', borderRadius:'10px' }}>
            {/* Bright halo */}
            {burning && (
              <defs>
                <radialGradient id="mgflame">
                  <stop offset="0" stopColor="#ffffff" stopOpacity={halo} />
                  <stop offset="0.4" stopColor="#fff8c8" stopOpacity={halo * 0.7} />
                  <stop offset="1" stopColor="#fff8c8" stopOpacity="0" />
                </radialGradient>
              </defs>
            )}
            {burning && <circle cx="250" cy={flameY} r="120" fill="url(#mgflame)" />}

            {/* Tongs (held from above) */}
            <g>
              <line x1="250" y1="20" x2="250" y2="80" stroke="#7a6a5e" strokeWidth="3" />
              <path d={`M 240 80 L 250 ${ribbonTop - 4} L 260 80 Z`}
                fill="#7a6a5e" stroke="#5a4a38" strokeWidth="1" />
              <text x="250" y="14" textAnchor="middle" fontSize="9" fill="#9a8a7a">tongs</text>
            </g>

            {/* Mg ribbon */}
            {ribbonBottom > ribbonTop && (
              <rect x="244" y={ribbonTop} width="12" height={ribbonBottom - ribbonTop}
                fill="#bfbfbf" stroke="#7a7a7a" strokeWidth="0.5" />
            )}

            {/* Flame */}
            {burning && (
              <g>
                <ellipse cx="250" cy={flameY} rx={flameRadius} ry={flameRadius * 0.7}
                  fill="#ffffff" opacity="0.95" />
                <ellipse cx="250" cy={flameY} rx={flameRadius * 0.6} ry={flameRadius * 0.5}
                  fill="#fff8aa" />
                <ellipse cx="250" cy={flameY} rx={flameRadius * 0.3} ry={flameRadius * 0.25}
                  fill="#ffeebb" />
              </g>
            )}

            {/* O₂ molecules drifting in */}
            {oxygens}

            {/* Falling ash */}
            {ash}

            {/* Pile of MgO at the bottom */}
            {ashPileH > 0 && (
              <g>
                <ellipse cx="250" cy={320 - ashPileH / 2} rx={50 + ashPileH * 0.6}
                  ry={ashPileH / 2 + 3} fill="#f5f5f5" stroke="#cccccc" strokeWidth="0.5" />
                <text x="250" y={335} textAnchor="middle" fontSize="11" fill="#cccccc"
                  fontWeight="700">white MgO ash</text>
              </g>
            )}

            {/* Side captions */}
            <text x="40" y="40" fontSize="11" fill="#ff8866" fontWeight="700">Reactant: Mg</text>
            <text x="40" y="56" fontSize="10" fill="#9a8a7a">silvery metal ribbon</text>

            <text x="380" y="40" fontSize="11" fill="#ff8866" fontWeight="700">+ O₂ from air</text>
            <text x="380" y="56" fontSize="10" fill="#9a8a7a">supports combustion</text>
          </svg>

          <StageBar stages={stages} current={stageIdx} />
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
