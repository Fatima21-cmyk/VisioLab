import { useState, useEffect, useRef } from 'react'
import { ChemShell, DarkPanel, ControlBar, InfoChip } from './_shared'

// Classic NH₃ + HCl diffusion-tube demo: NH₃ enters from the left,
// HCl from the right. Where they meet, a white NH₄Cl ring forms.
// Per Graham's Law, NH₃ diffuses faster than HCl (lighter molar mass)
// — so the ring forms closer to the HCl end (about 3:5 from the NH₃ end).

const TUBE = { x: 60, y: 150, w: 480, h: 60 }

function rand(s) { return ((s * 9301 + 49297) % 233280) / 233280 }

export default function DiffusionLab() {
  const [running, setRunning] = useState(false)
  const [t, setT]   = useState(0)
  const [tick, setTick] = useState(0)
  const rafRef = useRef(null)

  // NH₃: M = 17, HCl: M = 36.5  →  rate ratio = √(36.5/17) ≈ 1.466
  const nh3Rate = 1.466
  const hclRate = 1.0
  const ringPos = TUBE.x + TUBE.w * (nh3Rate / (nh3Rate + hclRate))   // ≈ at ~ 60 + 480 × 0.594 ≈ 345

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

  // Front position of each gas
  const nh3Front  = TUBE.x + Math.min(TUBE.w * (nh3Rate / (nh3Rate + hclRate)) + 4,
                                       (TUBE.w / 2) * t * 2 * nh3Rate / 1.0)
  const hclFront  = TUBE.x + TUBE.w - Math.min(TUBE.w * (hclRate / (nh3Rate + hclRate)) + 4,
                                                (TUBE.w / 2) * t * 2 * hclRate / 1.0)

  // Particles for each gas — render ones that have diffused into the tube
  const particles = []
  // NH3
  const nh3Count = Math.floor(20 * Math.min(1, t * 1.5))
  for (let i = 0; i < nh3Count; i++) {
    const baseX = TUBE.x + 4 + rand(i * 1.7) * (nh3Front - TUBE.x - 8)
    const x = baseX + Math.sin(tick * 1.5 + i) * 5
    const y = TUBE.y + 8 + rand(i * 2.3) * (TUBE.h - 16)
    particles.push(<g key={'n'+i}>
      <circle cx={x} cy={y} r="6" fill="#88aaff" opacity="0.25" />
      <text x={x} y={y + 3} textAnchor="middle" fontSize="7" fontWeight="700" fill="#88aaff">NH₃</text>
    </g>)
  }
  // HCl
  const hclCount = Math.floor(20 * Math.min(1, t * 1.5))
  for (let i = 0; i < hclCount; i++) {
    const baseX = hclFront + rand(i * 1.5) * (TUBE.x + TUBE.w - 4 - hclFront)
    const x = baseX + Math.sin(tick * 1.2 + i + 1) * 4
    const y = TUBE.y + 8 + rand(i * 2.7) * (TUBE.h - 16)
    particles.push(<g key={'h'+i}>
      <circle cx={x} cy={y} r="6" fill="#5aa05e" opacity="0.25" />
      <text x={x} y={y + 3} textAnchor="middle" fontSize="7" fontWeight="700" fill="#5aa05e">HCl</text>
    </g>)
  }

  // White ring of NH₄Cl appears where the fronts meet
  const ringFormation = Math.min(1, Math.max(0, (Math.min(nh3Front, hclFront + 30) - hclFront + 30) / 60))
  const ringDensity = ringFormation * (t > 0.55 ? 1 : t / 0.55)
  const ringX = ringPos + (Math.sin(tick * 0.5) * 2)

  const stages = ['Cotton wool soaked','NH₃ + HCl gases enter','Diffusion fronts move',
                  'Fronts meet — NH₄Cl forms','Ring stabilises (closer to HCl)']
  const stageIdx = !running && t === 0 ? 0
                 : t < 0.15 ? 1 : t < 0.5 ? 2 : t < 0.85 ? 3 : 4

  return (
    <ChemShell title="Gas Diffusion: NH₃ vs HCl"
      subtitle="Cotton wool soaked in concentrated NH₃ is plugged into one end of a horizontal glass tube; cotton wool soaked in concentrated HCl is plugged into the other. NH₃ molecules are lighter (M = 17) and diffuse faster than HCl molecules (M = 36.5). Where the fronts meet, a white ring of NH₄Cl appears — closer to the HCl end."
      type="Graham's Law of Diffusion"
      equation="rate ∝ 1/√M    →    r(NH₃) / r(HCl) = √(36.5 / 17) ≈ 1.47"
      tags={[['Diffusion','#2c60a0'],['Class 9 Ch.5','#1a6030'],["Graham's Law",'#5040a0']]}
      procedure={[
        { step:1, emoji:'🧪', title:'Glass tube, two cotton plugs', text:'A long horizontal glass tube. Soak one plug in conc. ammonia, the other in conc. hydrochloric acid.' },
        { step:2, emoji:'🚦', title:'Insert plugs simultaneously', text:'Both ends are sealed at the same instant. The two gases start diffusing along the tube.' },
        { step:3, emoji:'⚡', title:'Different speeds', text:'NH₃ (17 g/mol) is lighter than HCl (36.5 g/mol), so it diffuses about √(36.5/17) ≈ 1.47× faster.' },
        { step:4, emoji:'🤍', title:'White ring of NH₄Cl', text:'NH₃ + HCl → NH₄Cl(s). The white ring marks where they meet — closer to the HCl end.' },
        { step:5, emoji:'📐', title:'Predicting position', text:'Distance from each end is in the ratio of the diffusion rates. From the NH₃ end the ring is at fraction 1.47/(1+1.47) ≈ 0.59 of the tube length.' },
      ]}>
      <DarkPanel padding="0">
        <ControlBar onStart={start} onReset={reset} running={running} extra={
          <InfoChip color="#5040a0">
            Ring at {Math.round((ringPos - TUBE.x) / TUBE.w * 100)}% from NH₃ end
          </InfoChip>
        } />
        <div style={{ padding:'1.25rem' }}>
          <svg viewBox="0 0 600 320" style={{ width:'100%', height:'auto', maxHeight:'380px',
            background:'#0e0d0a', borderRadius:'10px' }}>
            {/* Tube */}
            <rect x={TUBE.x} y={TUBE.y} width={TUBE.w} height={TUBE.h}
              fill="rgba(160,180,200,0.05)" stroke="rgba(255,255,255,0.5)" strokeWidth="2" rx="4" />

            {/* Cotton plugs */}
            <rect x={TUBE.x - 24} y={TUBE.y + 4} width="22" height={TUBE.h - 8}
              fill="#aabbcc" stroke="#7a8a9a" strokeWidth="1" rx="2" />
            <rect x={TUBE.x + TUBE.w + 2} y={TUBE.y + 4} width="22" height={TUBE.h - 8}
              fill="#aabbcc" stroke="#7a8a9a" strokeWidth="1" rx="2" />

            {/* Plug labels */}
            <text x={TUBE.x - 13} y={TUBE.y - 6} textAnchor="middle" fontSize="11"
              fill="#88aaff" fontWeight="700">NH₃</text>
            <text x={TUBE.x - 13} y={TUBE.y + TUBE.h + 16} textAnchor="middle" fontSize="9"
              fill="#9a8a7a">M = 17</text>

            <text x={TUBE.x + TUBE.w + 13} y={TUBE.y - 6} textAnchor="middle" fontSize="11"
              fill="#5aa05e" fontWeight="700">HCl</text>
            <text x={TUBE.x + TUBE.w + 13} y={TUBE.y + TUBE.h + 16} textAnchor="middle" fontSize="9"
              fill="#9a8a7a">M = 36.5</text>

            {/* Diffusion fronts (vertical dashed line) */}
            {(running || t > 0) && (
              <>
                <line x1={nh3Front} y1={TUBE.y - 4} x2={nh3Front} y2={TUBE.y + TUBE.h + 4}
                  stroke="#88aaff" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" />
                <line x1={hclFront} y1={TUBE.y - 4} x2={hclFront} y2={TUBE.y + TUBE.h + 4}
                  stroke="#5aa05e" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" />
              </>
            )}

            {/* Particles */}
            {particles}

            {/* NH₄Cl ring */}
            {ringDensity > 0.05 && (
              <g>
                <ellipse cx={ringX} cy={TUBE.y + TUBE.h / 2} rx="14" ry={TUBE.h / 2 - 3}
                  fill="rgba(255,255,255,0.85)" opacity={ringDensity} />
                <text x={ringX} y={TUBE.y - 12} textAnchor="middle" fontSize="11"
                  fill="#fafafa" fontWeight="700">NH₄Cl ring</text>
              </g>
            )}

            {/* Distance scale */}
            <line x1={TUBE.x} y1={TUBE.y + TUBE.h + 30} x2={TUBE.x + TUBE.w}
              y2={TUBE.y + TUBE.h + 30} stroke="#5a4a38" strokeWidth="1" />
            {[0, 25, 50, 75, 100].map(p => (
              <g key={p}>
                <line x1={TUBE.x + TUBE.w * p / 100} y1={TUBE.y + TUBE.h + 28}
                  x2={TUBE.x + TUBE.w * p / 100} y2={TUBE.y + TUBE.h + 32}
                  stroke="#5a4a38" />
                <text x={TUBE.x + TUBE.w * p / 100} y={TUBE.y + TUBE.h + 44} textAnchor="middle"
                  fontSize="9" fill="#9a8a7a">{p}%</text>
              </g>
            ))}
            <line x1={ringPos} y1={TUBE.y + TUBE.h + 26} x2={ringPos} y2={TUBE.y + TUBE.h + 34}
              stroke="#fafafa" strokeWidth="2" />
            <text x={ringPos} y={TUBE.y + TUBE.h + 60} textAnchor="middle" fontSize="9"
              fill="#fafafa" fontWeight="700">predicted ring position</text>

            {/* Conceptual legend */}
            <g transform="translate(60 280)">
              <text x="0" y="0" fontSize="10" fill="#9a8a7a">
                Lighter molecules diffuse faster — that is why the ring is past the centre,
                closer to the heavier (HCl) end.
              </text>
            </g>
          </svg>
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
