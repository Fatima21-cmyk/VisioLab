import { useState, useEffect, useRef } from 'react'
import { ChemShell, DarkPanel, ControlBar, StageBar, InfoChip } from './_shared'

// Thermal decomposition. Two variants:
//   caco3:  CaCO₃ → CaO + CO₂↑ — solid breaks down, CO₂ bubbles into lime
//           water (turns milky → confirms CO₂).
//   hgo:    2HgO → 2Hg + O₂↑ — red powder breaks down to silver droplets
//           and O₂ which relights a glowing splint.

const VARIANTS = {
  caco3: {
    title:'Decomposition of Limestone',
    subtitle:'When calcium carbonate (limestone, marble, chalk) is heated above 840 °C it breaks down into calcium oxide (quicklime) and carbon dioxide gas. Bubbling the CO₂ through lime water turns it milky — this is the classic test for CO₂.',
    equation:'CaCO₃(s) → CaO(s) + CO₂(g)↑',
    type:'Decomposition (Thermal)',
    tags:[['Decomposition','#2c60a0'],['Endothermic','#a03030'],['Class 9 Ch.8','#1a6030']],
    reactantColor:'#f0e8d8',
    productColor: '#fff0d8',
    reactantLabel:'CaCO₃ (white powder)',
    productLabel: 'CaO (white powder)',
    gas:{ name:'CO₂', color:'rgba(180,180,180,0.6)' },
    detector:{ initial:'lime water (clear)', after:'milky white', initialColor:'rgba(220,235,240,0.45)',
               afterColor:'rgba(245,245,245,0.8)' },
    procedure:[
      { step:1, emoji:'🧪', title:'Set up a hard-glass test tube', text:'Place a small amount of marble chips or chalk in a heat-resistant test tube. Connect a delivery tube into a beaker of lime water (Ca(OH)₂).' },
      { step:2, emoji:'🔥', title:'Heat strongly', text:'A roaring blue Bunsen flame; the temperature must exceed about 840 °C.' },
      { step:3, emoji:'💨', title:'CO₂ bubbles into lime water', text:'Lime water turns milky as Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O.' },
      { step:4, emoji:'🤍', title:'Quicklime remains', text:'After cooling, a white solid (CaO) is left in the test tube. Adding water gives Ca(OH)₂ + a lot of heat — the slaking reaction.' },
      { step:5, emoji:'🏭', title:'Industrial use', text:'This is the basis of the cement and lime industries; CaO is also used in steel making and water treatment.' },
    ],
  },
  hgo: {
    title:'Decomposition of Mercury(II) Oxide',
    subtitle:'Red mercury(II) oxide breaks down on heating into silver-coloured liquid mercury and oxygen gas. Joseph Priestley used this reaction in 1774 to discover oxygen. ⚠️ Mercury vapour is toxic — fume cupboard only.',
    equation:'2 HgO(s) → 2 Hg(l) + O₂(g)↑',
    type:'Decomposition (Thermal)',
    tags:[['Decomposition','#2c60a0'],['Historical','#a07030'],['Class 9 Ch.8','#1a6030']],
    reactantColor:'#c83838',
    productColor: '#cccccc',
    reactantLabel:'HgO (red powder)',
    productLabel: 'Hg (silver droplets)',
    gas:{ name:'O₂', color:'rgba(255,160,140,0.5)' },
    detector:{ initial:'glowing splint', after:'rekindled flame', initialColor:'rgba(255,200,100,0.4)',
               afterColor:'rgba(255,180,40,0.8)' },
    procedure:[
      { step:1, emoji:'⚠️', title:'Mercury safety — teacher only', text:'Mercury vapour is highly toxic. This must only be done in a working fume cupboard with full PPE.' },
      { step:2, emoji:'🧪', title:'Place HgO in a hard-glass tube', text:'A small amount of red HgO. Connect to a gas-collection tube of water (collect O₂ by water displacement).' },
      { step:3, emoji:'🔥', title:'Heat with a strong flame', text:'The red colour fades; silver droplets of Hg appear on the cooler walls.' },
      { step:4, emoji:'💨', title:'Test the gas', text:'A glowing splint at the mouth of the collection tube re-lights → confirms oxygen.' },
      { step:5, emoji:'📜', title:'Historical note', text:'1774 — Priestley used this exact reaction to isolate "dephlogisticated air" (later named oxygen by Lavoisier). Foundational chemistry experiment.' },
    ],
  },
}

export default function DecompositionLab({ variant = 'caco3' }) {
  const v = VARIANTS[variant]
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

  // Solid colour transition reactant → product
  const solidColour = t < 0.2 ? v.reactantColor :
                      t > 0.8 ? v.productColor :
                      // simple linear blend in display only via opacity overlay
                      v.reactantColor

  // Detector colour
  const detectorColour = t > 0.4 ?
    (t < 0.4 ? v.detector.initialColor :
     `color-mix(in srgb, ${v.detector.initialColor} ${100 - (t - 0.4) * 100}%, ${v.detector.afterColor})`) :
    v.detector.initialColor

  // Bubbles travelling through delivery tube + into the detector beaker
  const bubbles = []
  if (running || t > 0.2) {
    for (let i = 0; i < 8; i++) {
      const phase = ((tick * 0.5 + i * 0.13) % 1)
      // Path: from the test tube → delivery tube → detector beaker
      let bx, by
      if (phase < 0.4) {
        // Going up out of the test tube
        bx = 130
        by = 220 - phase / 0.4 * 70
      } else if (phase < 0.7) {
        // Through delivery tube to the right
        const p = (phase - 0.4) / 0.3
        bx = 130 + p * 230
        by = 150 - Math.sin(p * Math.PI) * 20
      } else {
        // Down into the beaker
        const p = (phase - 0.7) / 0.3
        bx = 360
        by = 150 + p * 90
      }
      bubbles.push(
        <circle key={i} cx={bx} cy={by} r="4" fill={v.gas.color}
          stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
      )
    }
  }

  // Mercury droplets accumulate at the bottom of the test tube (HgO variant)
  const droplets = []
  if (variant === 'hgo' && t > 0.3) {
    for (let i = 0; i < Math.floor(t * 6); i++) {
      const x = 122 + (i * 7) % 16
      const y = 240 - i * 2
      droplets.push(
        <ellipse key={i} cx={x} cy={y} rx="3" ry="2" fill="#cccccc" stroke="#888" strokeWidth="0.3" />
      )
    }
  }

  // CaO/HgO solid colour smoothly shifts via a top overlay
  const overlayOpacity = Math.min(1, Math.max(0, (t - 0.2) / 0.6))

  const stages = ['Cold solid','Heating','Decomposition begins',
                  variant === 'caco3' ? 'CO₂ bubbles into lime water' : 'O₂ collected',
                  variant === 'caco3' ? 'Quicklime remains' : 'Mercury droplets remain']
  const stageIdx = !running && t === 0 ? 0
                 : t < 0.15 ? 1 : t < 0.4 ? 2 : t < 0.85 ? 3 : 4

  return (
    <ChemShell title={v.title} subtitle={v.subtitle} type={v.type}
      equation={v.equation} tags={v.tags} procedure={v.procedure}>
      <DarkPanel padding="0">
        <ControlBar onStart={start} onReset={reset} running={running} extra={
          <InfoChip color={t > 0.4 ? '#5aa05e' : '#a07030'}>
            {t > 0.4 ? `${v.gas.name} confirmed` : 'Heating'}
          </InfoChip>
        } />
        <div style={{ padding:'1.25rem' }}>
          <svg viewBox="0 0 500 320" style={{ width:'100%', height:'auto', maxHeight:'400px',
            background:'#0e0d0a', borderRadius:'10px' }}>
            {/* Test tube (clamped at angle slightly down) */}
            <g>
              {/* Tube outline */}
              <path d="M 105 100 L 105 220 Q 105 250 130 250 Q 155 250 155 220 L 155 100 Z"
                fill="rgba(140,180,220,0.06)" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
              {/* Solid inside */}
              <path d="M 105 200 L 105 220 Q 105 248 130 248 Q 155 248 155 220 L 155 200 Z"
                fill={v.reactantColor} />
              {/* Product overlay (fades in) */}
              <path d="M 105 200 L 105 220 Q 105 248 130 248 Q 155 248 155 220 L 155 200 Z"
                fill={v.productColor} opacity={overlayOpacity} />
              {/* Mercury droplets if HgO */}
              {droplets}
              {/* Stopper */}
              <rect x="100" y="92" width="60" height="10" rx="2" fill="#5a4a38" />
              {/* Delivery tube */}
              <path d="M 130 92 L 130 70 L 360 70 L 360 150"
                fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" />

              {/* Bunsen flame underneath */}
              {running && (
                <g transform="translate(110 270)">
                  <ellipse cx="20" cy="0" rx="16" ry="22" fill="#5599ff" opacity="0.7" />
                  <ellipse cx="20" cy="4" rx="8" ry="14" fill="#aaccff" opacity="0.9" />
                  <text x="20" y="40" textAnchor="middle" fontSize="9" fill="#9a8a7a">🔥</text>
                </g>
              )}

              {/* Solid label */}
              <text x="130" y="285" textAnchor="middle" fontSize="9" fill="#c8b090"
                fontWeight="700">
                {t > 0.6 ? v.productLabel : v.reactantLabel}
              </text>
            </g>

            {/* Detector beaker on the right */}
            <g>
              <path d="M 320 150 L 320 250 Q 320 265 335 265 L 405 265 Q 420 265 420 250 L 420 150"
                fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
              {/* Liquid */}
              <rect x="322" y={variant === 'caco3' ? 175 : 175} width="96"
                height={variant === 'caco3' ? 88 : 88}
                fill={t > 0.4 ? v.detector.afterColor : v.detector.initialColor}
                style={{ transition:'fill 1s' }} />
              {/* Bubbles in the liquid */}
              {variant === 'caco3' && t > 0.4 && [0,1,2,3].map(i => (
                <circle key={i} cx={340 + i * 20} cy={250 - ((tick * 60 + i * 30) % 70)}
                  r="2.5" fill="rgba(180,180,180,0.7)" />
              ))}
              {/* Splint icon for HgO variant — flickers brighter when O₂ arrives */}
              {variant === 'hgo' && t > 0.4 && (
                <g transform="translate(370 130)">
                  <rect x="-1" y="0" width="2" height="40" fill="#5a4a38" />
                  <ellipse cx="0" cy="-4" rx={5 + Math.sin(tick * 14) * 2}
                    ry={9 + Math.sin(tick * 14) * 3}
                    fill={t > 0.5 ? '#ffaa44' : '#cc8844'} opacity="0.9" />
                  <text x="0" y="60" textAnchor="middle" fontSize="9" fill="#c8b090">
                    glowing splint
                  </text>
                </g>
              )}
              <text x="370" y="285" textAnchor="middle" fontSize="9" fill="#c8b090"
                fontWeight="700">
                {t > 0.4 ? v.detector.after : v.detector.initial}
              </text>
            </g>

            {/* Bubbles */}
            {bubbles}

            {/* Top label */}
            <text x="240" y="50" textAnchor="middle" fontSize="11" fill={v.gas.color === 'rgba(180,180,180,0.6)' ? '#c0c0c0' : '#ffaa88'}
              fontWeight="700">
              {v.gas.name} gas escapes →
            </text>
          </svg>

          <StageBar stages={stages} current={stageIdx} />
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
