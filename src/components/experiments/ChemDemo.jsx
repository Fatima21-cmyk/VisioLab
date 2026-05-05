import { useState, useRef, useEffect } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useProgress } from '../../hooks/useProgress'

const REACTIONS = {
  chameleon: {
    name:'Chemical Chameleon', icon:'🌈',
    tags:[['Redox','#a03030'],['Manganese','#2c60a0'],['Grade 9–12','#1a6030'],['30–45 min','#5040a0']],
    desc:'KMnO₄ reacts with glucose in alkaline solution cycling through 5 oxidation states — purple → blue → green → yellow → colourless.',
    equation:'2KMnO₄ + C₆H₁₂O₆ + 2NaOH → 2MnO₂↓ + Na₂CO₃ + K₂CO₃ + 3H₂O',
    flasks:[
      { label:'Potassium Permanganate', formula:'KMnO₄',        liquidColor:'rgba(120,40,160,0.82)', labelColor:'#c084fc' },
      { label:'Glucose Solution',       formula:'C₆H₁₂O₆',     liquidColor:'rgba(200,160,30,0.65)', labelColor:'#d4a020' },
      { label:'Sodium Hydroxide',       formula:'NaOH',          liquidColor:'rgba(100,100,220,0.55)', labelColor:'#8080e0' },
    ],
    procedure:[
      { step:1, emoji:'🧪', title:'Take a clean beaker',        text:'Take a large beaker and place it on the table. Make sure it is completely empty and dry.' },
      { step:2, emoji:'💧', title:'Add NaOH solution first',    text:'Slowly pour the sodium hydroxide (NaOH) solution into the beaker. This makes the solution strongly alkaline (pH 13). This step must be done first — without it the reaction will not work.' },
      { step:3, emoji:'🟣', title:'Add KMnO₄ — turns purple',  text:'Now pour the potassium permanganate (KMnO₄) solution in. The liquid will turn a deep purple colour. Wait 20 seconds and watch it clearly.' },
      { step:4, emoji:'🍬', title:'Add glucose slowly — turns blue then green', text:'Very slowly add the glucose solution drop by drop and gently swirl. First the colour changes to blue, then to green. Do not rush — slow addition gives better colour stages.' },
      { step:5, emoji:'🟡', title:'Pour remaining glucose — turns yellow', text:'Now pour the rest of the glucose in one go and swirl the beaker. The solution will turn yellow or orange. You may see brown particles forming at the bottom — that is MnO₂.' },
      { step:6, emoji:'✅', title:'Wait — turns colourless',   text:'Leave the beaker still for 1 to 2 minutes. The solution will slowly become nearly colourless with brown solid settled at the bottom. Reaction is complete!' },
    ],
    stages:[
      { color:'rgba(120,40,160,0.82)', label:'Purple — Mn⁷⁺',  detail:'KMnO₄ dissolved in NaOH. Max oxidation state.', pb:'rgba(140,40,180,0.15)', pc:'#7030a0', pbr:'rgba(140,40,180,0.35)' },
      { color:'rgba(25,70,200,0.80)',  label:'Blue — Mn⁶⁺',    detail:'Glucose donates electrons. Mn: +7 → +6.',       pb:'rgba(25,70,200,0.15)',  pc:'#1040c0', pbr:'rgba(25,70,200,0.35)' },
      { color:'rgba(18,130,55,0.80)',  label:'Green — Mn⁵⁺',   detail:'Hypomanganate. Mn: +6 → +5.',                  pb:'rgba(18,130,55,0.15)',  pc:'#0a6828', pbr:'rgba(18,130,55,0.35)' },
      { color:'rgba(185,135,8,0.84)',  label:'Yellow — Mn⁴⁺',  detail:'MnO₂ precipitate starts. Mn: +5 → +4.',       pb:'rgba(185,135,8,0.15)',  pc:'#7a5800', pbr:'rgba(185,135,8,0.35)' },
      { color:'rgba(140,130,120,0.28)',label:'Colourless — Mn²⁺',detail:'Final state. MnO₂ settles at bottom.',       pb:'rgba(120,110,100,0.12)',pc:'#6a5a50', pbr:'rgba(120,110,100,0.3)' },
    ]
  },
  iodine: {
    name:'Iodine Clock', icon:'🟤',
    tags:[['Kinetics','#2c60a0'],['Oscillating','#7030a0'],['Grade 10–12','#1a6030'],['10–15 min','#a03030']],
    desc:'Two colourless solutions mix and suddenly turn deep blue-black when the starch–iodine complex forms.',
    equation:'IO₃⁻ + 3HSO₃⁻ → I⁻ + ... → [starch·I₂ = deep blue-black]',
    flasks:[
      { label:'Solution A', formula:'KIO₃ + Starch',    liquidColor:'rgba(240,235,215,0.6)',  labelColor:'#a89870' },
      { label:'Solution B', formula:'NaHSO₃ + H₂SO₄', liquidColor:'rgba(235,235,220,0.55)', labelColor:'#a09880' },
    ],
    procedure:[
      { step:1, emoji:'🧪', title:'Prepare two solutions',      text:'Make Solution A by mixing potassium iodate (KIO₃) and a little liquid starch in water. Make Solution B by dissolving sodium bisulfite (NaHSO₃) in water with a few drops of dilute acid.' },
      { step:2, emoji:'⏱', title:'Set your stopwatch ready',   text:'The colour change happens suddenly, so have your stopwatch ready before mixing. This is the exciting part!' },
      { step:3, emoji:'🔀', title:'Pour A into B — start timer', text:'Pour Solution A into Solution B at the same time and start your stopwatch immediately. Stir gently. The liquid looks completely clear at first — nothing seems to be happening.' },
      { step:4, emoji:'🟡', title:'Watch for yellowing',        text:'After a few seconds you may see a slight yellow colour. This means iodine (I₂) is starting to build up. The internal "chemical clock" is ticking.' },
      { step:5, emoji:'🟦', title:'SUDDEN blue-black switch!',  text:'At a specific moment, the solution will suddenly turn deep blue-black all at once. Stop your timer! This happens because the starch reacts with free iodine the instant the bisulfite runs out.' },
      { step:6, emoji:'🔁', title:'Try different temperatures', text:'Repeat the experiment with warm water and cold water. Record the time each takes. Warmer water = faster reaction. This shows how temperature affects reaction rate.' },
    ],
    stages:[
      { color:'rgba(240,235,215,0.45)', label:'Clear — mixing',       detail:'KIO₃ + starch + NaHSO₃ mixed.',     pb:'rgba(180,170,140,0.12)', pc:'#7a7060', pbr:'rgba(180,170,140,0.3)' },
      { color:'rgba(220,205,140,0.55)', label:'Pale yellow — I₂ trace',detail:'Bisulfite nearly exhausted.',      pb:'rgba(200,170,60,0.15)',  pc:'#7a6010', pbr:'rgba(200,170,60,0.35)' },
      { color:'rgba(130,95,15,0.72)',   label:'Amber — I₂ rising',    detail:'Free I₂ accumulating rapidly.',    pb:'rgba(140,100,20,0.15)',  pc:'#704810', pbr:'rgba(140,100,20,0.35)' },
      { color:'rgba(12,12,55,0.9)',     label:'BLUE-BLACK! Starch·I₂', detail:'Clock strikes — complex formed!', pb:'rgba(20,20,100,0.18)',   pc:'#1818a0', pbr:'rgba(20,20,100,0.4)' },
      { color:'rgba(235,230,210,0.45)', label:'Clears again',          detail:'In oscillating version — repeats.',pb:'rgba(180,170,140,0.12)',pc:'#8a7a6a', pbr:'rgba(180,170,140,0.25)' },
    ]
  },
  elephant: {
    name:'Elephant Toothpaste', icon:'🐘',
    tags:[['Decomposition','#2c60a0'],['Catalysis','#1a6030'],['Grade 7–12','#a03030'],['5 min','#5040a0']],
    desc:'H₂O₂ decomposes rapidly with KI catalyst — oxygen trapped in soap foam erupts as a dramatic column.',
    equation:'2H₂O₂ → (KI) → 2H₂O + O₂↑ + heat + foam',
    flasks:[
      { label:'Hydrogen Peroxide', formula:'H₂O₂ 30%',          liquidColor:'rgba(220,215,200,0.65)', labelColor:'#a8a090' },
      { label:'KI + Dish Soap',    formula:'Catalyst + Soap',    liquidColor:'rgba(180,220,180,0.6)',  labelColor:'#60a860' },
    ],
    procedure:[
      { step:1, emoji:'🧪', title:'Set up the cylinder',        text:'Place a tall graduated cylinder or empty bottle on a tray or newspaper — it will overflow! Pour 50 mL of 30% hydrogen peroxide (H₂O₂) into the cylinder.' },
      { step:2, emoji:'🧼', title:'Add dish soap and colour',   text:'Squeeze in one tablespoon of dish soap (washing-up liquid). Add a few drops of food colouring if you want a colourful foam. Swirl the cylinder gently to mix.' },
      { step:3, emoji:'🧫', title:'Prepare the catalyst',       text:'In a small separate cup, dissolve potassium iodide (KI) granules in a little warm water. Stir until fully dissolved. This is your catalyst — it starts the reaction.' },
      { step:4, emoji:'🚀', title:'Pour catalyst — STAND BACK!', text:'Quickly pour the KI solution into the cylinder and immediately step back. The reaction starts in less than 1 second. A huge foam column will shoot upward out of the cylinder!' },
      { step:5, emoji:'🌡', title:'Touch the foam — feel the heat', text:'After 10 seconds, touch the foam with your hand. It will feel warm or even hot! This proves the reaction releases heat energy (it is exothermic). The foam itself is safe — it is just soapy water and oxygen bubbles.' },
      { step:6, emoji:'🔥', title:'Test with a glowing splint',  text:'Insert a glowing (not flaming) wooden splint into the foam cloud. It will burst back into flame — proving the gas produced is oxygen (O₂).' },
    ],
    stages:[
      { color:'rgba(220,215,200,0.5)',  label:'H₂O₂ + soap ready',   detail:'30% H₂O₂ + dish soap in cylinder.', pb:'rgba(180,170,150,0.15)', pc:'#7a7060', pbr:'rgba(180,170,150,0.3)' },
      { color:'rgba(200,215,230,0.6)',  label:'KI catalyst added',    detail:'Activation energy drops instantly.', pb:'rgba(100,150,200,0.15)', pc:'#3060a0', pbr:'rgba(100,150,200,0.3)' },
      { color:'rgba(230,240,250,0.75)', label:'Foam begins!',          detail:'O₂ production starts. Soap traps gas.',pb:'rgba(180,210,240,0.18)',pc:'#3070a0', pbr:'rgba(180,210,240,0.35)' },
      { color:'rgba(240,248,255,0.88)', label:'FOAM COLUMN erupts!',   detail:'Peak O₂ — foam is warm/hot!',        pb:'rgba(200,230,255,0.22)',pc:'#1860b0', pbr:'rgba(200,230,255,0.45)' },
      { color:'rgba(215,225,215,0.45)', label:'Foam settling',          detail:'H₂O₂ fully decomposed.',            pb:'rgba(160,180,160,0.12)',pc:'#506050', pbr:'rgba(160,180,160,0.25)' },
    ]
  },
  bleach: {
    name:'Bleach Flower', icon:'🌸',
    tags:[['Chemiluminescence','#7030a0'],['Luminol','#2c60a0'],['Grade 10–12','#1a6030'],['15 min','#904020']],
    desc:'Luminol + H₂O₂ in alkaline solution produces blue-green glow — same chemistry as forensic blood detection.',
    equation:'Luminol + H₂O₂ + OH⁻ → 3-APA* → 3-APA + hν (425 nm)',
    flasks:[
      { label:'Luminol Solution', formula:'Luminol + NaOH', liquidColor:'rgba(220,215,205,0.55)', labelColor:'#a8a898' },
      { label:'Oxidiser',         formula:'H₂O₂ (3%)',      liquidColor:'rgba(215,220,225,0.55)', labelColor:'#9098a8' },
    ],
    procedure:[
      { step:1, emoji:'🧪', title:'Prepare the luminol solution', text:'Dissolve a small amount of luminol powder in sodium hydroxide (NaOH) solution. The liquid will look completely colourless under normal light. Store it in a dark bottle if possible.' },
      { step:2, emoji:'🌑', title:'Turn off all the lights',      text:'This step is very important — the room must be completely dark for the glow to be visible. Close curtains and turn off all lights. Give your eyes about 30 seconds to adjust to the dark.' },
      { step:3, emoji:'💧', title:'Add hydrogen peroxide',        text:'Slowly pour the hydrogen peroxide (H₂O₂) into the luminol solution. You will see a beautiful blue-green glow appear immediately where the two liquids mix together.' },
      { step:4, emoji:'🔵', title:'Observe the peak glow',       text:'Hold the beaker up in the dark. The blue-green colour glows at about 425 nanometres wavelength. This is the same chemical reaction that crime scene investigators use to detect trace blood!' },
      { step:5, emoji:'📸', title:'Photograph it',               text:'If you have a phone, set it to slow shutter or night mode and take a photo. The glow lasts about 30 to 60 seconds before slowly fading as the luminol is used up.' },
      { step:6, emoji:'💡', title:'Turn lights back on',         text:'Once the glow fades, turn the lights on. The reaction is complete — luminol has been fully oxidised. The liquid is safe to dispose of by diluting with plenty of water.' },
    ],
    stages:[
      { color:'rgba(220,215,205,0.45)', label:'Luminol in NaOH',       detail:'Alkaline luminol solution prepared.', pb:'rgba(180,170,150,0.15)', pc:'#7a7060', pbr:'rgba(180,170,150,0.3)' },
      { color:'rgba(200,215,230,0.55)', label:'H₂O₂ added',            detail:'Oxidiser introduced. Reaction begins.', pb:'rgba(100,160,220,0.15)',pc:'#2a70b0', pbr:'rgba(100,160,220,0.3)' },
      { color:'rgba(80,190,255,0.65)',  label:'First glow!',             detail:'3-APA* excited state. Photons emitted.', pb:'rgba(60,180,255,0.18)',pc:'#0870c0', pbr:'rgba(60,180,255,0.38)' },
      { color:'rgba(50,170,255,0.85)',  label:'PEAK blue-green glow',   detail:'Maximum photon emission — 425 nm.',   pb:'rgba(40,160,255,0.22)', pc:'#0060c0', pbr:'rgba(40,160,255,0.45)' },
      { color:'rgba(160,210,240,0.35)', label:'Glow fading',             detail:'Luminol fully oxidised.',             pb:'rgba(140,190,220,0.12)',pc:'#3070a0', pbr:'rgba(140,190,220,0.25)' },
    ]
  }
}

const RXN_LIST = Object.entries(REACTIONS).map(([id, r]) => ({ id, ...r }))

export default function ChemDemo() {
  const { user } = useAuth()
  const { markCompleted, isCompleted } = useProgress(user?.id)
  const [rxnId, setRxnId]           = useState('chameleon')
  const [activeTab, setActiveTab]   = useState('demo')
  const [running, setRunning]       = useState(false)
  const [stage, setStage]           = useState(0)
  const [speed, setSpeed]           = useState(1)
  const timerRef = useRef(null)
  const rxn = REACTIONS[rxnId]

  useEffect(() => {
    setRunning(false); setStage(0)
    clearTimeout(timerRef.current)
  }, [rxnId])

  const start = () => {
    if (running) return
    setRunning(true); setStage(0)
    runStage(0)
  }

  const runStage = (s) => {
    if (s >= rxn.stages.length) { setRunning(false); return }
    setStage(s)
    timerRef.current = setTimeout(() => runStage(s + 1), 2400 / speed)
  }

  const reset = () => {
    clearTimeout(timerRef.current)
    setRunning(false); setStage(0)
  }

  const handleComplete = async () => {
    await markCompleted('chem', rxnId)
  }

  const currentStage = rxn.stages[stage] || rxn.stages[0]

  const TABS = ['demo','prep','script','science','safety','tips']

  return (
    <div className="fade-up">
      {/* Hero */}
      <div style={{ background:'linear-gradient(135deg,rgba(180,60,40,0.05),rgba(200,120,50,0.03))',
        border:'1.5px solid var(--border)', borderRadius:'16px', padding:'1.5rem 2rem', marginBottom:'1.5rem' }}>
        <h2 style={{ fontSize:'1.4rem', fontWeight:700, marginBottom:'6px' }}>⚗️ {rxn.name}</h2>
        <p style={{ color:'var(--muted)', fontSize:'0.9rem', lineHeight:1.6, maxWidth:'600px', marginBottom:'1rem' }}>{rxn.desc}</p>
        <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
          {rxn.tags.map(([t,c]) => (
            <span key={t} style={{ fontSize:'11px', padding:'3px 10px', borderRadius:'20px', fontWeight:600,
              color:c, border:`1px solid ${c}40`, background:`${c}10` }}>{t}</span>
          ))}
          {isCompleted('chem', rxnId) && (
            <span style={{ fontSize:'11px', padding:'3px 10px', borderRadius:'20px', fontWeight:600,
              color:'#1a6030', border:'1px solid rgba(50,140,70,0.3)', background:'rgba(50,140,70,0.08)' }}>✓ Completed</span>
          )}
        </div>
      </div>

      {/* Reaction selector */}
      <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', marginBottom:'1.5rem', alignItems:'center' }}>
        <span style={{ fontSize:'11px', fontWeight:600, color:'var(--muted)', letterSpacing:'1px', textTransform:'uppercase' }}>Reaction:</span>
        {RXN_LIST.map(r => (
          <button key={r.id} onClick={() => setRxnId(r.id)}
            style={{ padding:'6px 14px', borderRadius:'20px', border:'1.5px solid var(--border2)',
              background: rxnId===r.id ? '#2c2420' : 'var(--card)',
              color: rxnId===r.id ? '#f0ebe3' : 'var(--muted)',
              fontFamily:'var(--font)', fontSize:'0.8rem', fontWeight:500, cursor:'pointer', transition:'all 0.2s' }}>
            {r.icon} {r.name}
          </button>
        ))}
      </div>

      {/* Sub tabs */}
      <div style={{ background:'var(--card)', border:'1.5px solid var(--border)', borderRadius:'12px', marginBottom:'1.5rem', overflow:'hidden' }}>
        <div style={{ display:'flex', borderBottom:'1px solid var(--border)', overflowX:'auto' }}>
          {[['demo','🧪 Live Demo'],['prep','⚗ Prep'],['script','🗣 Script'],['science','🔬 Science'],['safety','🛡 Safety'],['tips','💡 Tips']].map(([id,lbl]) => (
            <button key={id} onClick={() => setActiveTab(id)}
              style={{ padding:'0.75rem 1rem', background:'none', border:'none', cursor:'pointer',
                fontFamily:'var(--font)', fontSize:'0.8rem', fontWeight:500, whiteSpace:'nowrap',
                color: activeTab===id ? 'var(--text)' : 'var(--muted)',
                borderBottom: activeTab===id ? '2px solid #a03030' : '2px solid transparent',
                transition:'all 0.2s' }}>{lbl}</button>
          ))}
        </div>

        <div style={{ padding:'1.25rem' }}>
          {activeTab === 'demo' && (
            <div>
              {/* Equation */}
              <div style={{ background:'#1c1a18', border:'1px solid #3a3430', borderLeft:'3px solid #7060a8',
                borderRadius:'10px', padding:'1rem 1.25rem', marginBottom:'1.25rem' }}>
                <div style={{ fontSize:'11px', color:'#9a8a7a', letterSpacing:'1px', marginBottom:'6px' }}>EQUATION</div>
                <div style={{ fontFamily:'var(--mono)', fontSize:'0.88rem', color:'#c8b8f0' }}>{rxn.equation}</div>
              </div>

              {/* Demo area */}
              <div style={{ background:'#1c1a18', border:'1.5px solid #3a3430', borderRadius:'14px', overflow:'hidden' }}>
                <div style={{ background:'#242220', borderBottom:'1px solid #3a3430', padding:'0.9rem 1.25rem',
                  display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'8px' }}>
                  <h3 style={{ fontSize:'0.9rem', fontWeight:600, color:'#e8dfd0' }}>🧪 {rxn.name} — Reaction Chamber</h3>
                  <div style={{ display:'flex', gap:'8px' }}>
                    <button className="btn primary" onClick={start} disabled={running} style={{ fontSize:'0.8rem', padding:'6px 14px' }}>▶ Start</button>
                    <button className="btn" onClick={reset} style={{ fontSize:'0.8rem', padding:'6px 14px', color:'#c8b090', borderColor:'#5a4a38' }}>↺ Reset</button>
                    <button className="btn" onClick={() => setSpeed(s => s===1?3:1)}
                      style={{ fontSize:'0.8rem', padding:'6px 14px', color:'#b8a888', borderColor:'#5a4a38' }}>
                      ⚡ {speed===1?'Normal':'Fast'}
                    </button>
                  </div>
                </div>

                <div style={{ padding:'1.5rem' }}>
                  {/* Stage indicator */}
                  <div style={{ textAlign:'center', marginBottom:'1rem' }}>
                    <div style={{ display:'inline-block', padding:'5px 16px', borderRadius:'20px', fontSize:'12px', fontWeight:600,
                      background:currentStage.pb, color:currentStage.pc, border:`1px solid ${currentStage.pbr}`, transition:'all 0.8s' }}>
                      {currentStage.label}
                    </div>
                  </div>

                  {/* Full Lab Layout — Flasks + Reaction Beaker */}
                  <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'center', gap:'1.5rem', flexWrap:'wrap', marginBottom:'1rem' }}>

                    {/* Reagent Flasks */}
                    {rxn.flasks.map((flask, i) => (
                      <div key={i} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'8px' }}>
                        <svg width="80" height="130" viewBox="0 0 80 130" style={{ filter:'drop-shadow(0 3px 10px rgba(0,0,0,0.4))' }}>
                          <defs>
                            <clipPath id={`fclip${rxnId}${i}`}>
                              <path d="M24,16 L24,56 L4,112 Q4,124 40,124 Q76,124 76,112 L56,56 L56,16 Z"/>
                            </clipPath>
                          </defs>
                          {/* Flask body outline */}
                          <path d="M24,16 L24,56 L4,112 Q4,124 40,124 Q76,124 76,112 L56,56 L56,16 Z"
                            fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
                          {/* Liquid */}
                          <rect x="0" y="72" width="80" height="56"
                            fill={flask.liquidColor} clipPath={`url(#fclip${rxnId}${i})`}/>
                          {/* Neck */}
                          <rect x="20" y="10" width="40" height="8" rx="2" fill="rgba(255,255,255,0.12)"/>
                          {/* Formula label */}
                          <text x="40" y="100" textAnchor="middle" fill="rgba(255,255,255,0.9)"
                            fontSize="7.5" fontFamily="monospace">{flask.formula}</text>
                        </svg>
                        <div style={{ textAlign:'center' }}>
                          <div style={{ fontSize:'10px', color:'rgba(200,190,180,0.85)', fontWeight:500, maxWidth:'80px', lineHeight:1.3 }}>{flask.label}</div>
                          <div style={{ fontSize:'9px', fontFamily:'monospace', color:flask.labelColor, marginTop:'2px' }}>{flask.formula}</div>
                        </div>
                      </div>
                    ))}

                    {/* Arrow */}
                    <div style={{ color:'rgba(200,180,160,0.5)', fontSize:'1.4rem', marginBottom:'40px', flexShrink:0 }}>→</div>

                    {/* Reaction Beaker */}
                    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'8px' }}>
                      <svg width="130" height="175" viewBox="0 0 130 175" style={{ filter:'drop-shadow(0 4px 16px rgba(0,0,0,0.5))' }}>
                        <defs>
                          <clipPath id={`bclip${rxnId}`}><rect x="12" y="18" width="106" height="140" rx="4"/></clipPath>
                        </defs>
                        {/* Beaker body */}
                        <rect x="12" y="18" width="106" height="140" rx="4" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="2"/>
                        {/* Liquid — fills up as stages progress */}
                        <rect
                          x="12"
                          y={18 + 140 - (55 + stage * 17)}
                          width="106"
                          height={55 + stage * 17}
                          style={{ fill: currentStage.color, transition:'fill 1.6s ease, y 0.8s ease, height 0.8s ease' }}
                          clipPath={`url(#bclip${rxnId})`}
                        />
                        {/* Measurement lines */}
                        {[55,80,105,130].map(y => (
                          <line key={y} x1="12" y1={y} x2="22" y2={y} stroke="rgba(255,255,255,0.18)" strokeWidth="1"/>
                        ))}
                        {/* Base */}
                        <rect x="4" y="158" width="122" height="10" rx="4" fill="rgba(255,255,255,0.08)"/>
                        {/* Label */}
                        <text x="65" y="140" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="monospace">Reaction Vessel</text>
                        {/* Bubbles when running */}
                        {running && [30,65,98].map((x,i) => (
                          <circle key={i} cx={x} cy={130 - (stage * 8)} r={2 + i}
                            fill="rgba(255,255,255,0.3)"
                            style={{ animation:`float${i} ${1.2 + i*0.3}s ease-in infinite` }}/>
                        ))}
                      </svg>
                      <div style={{ textAlign:'center' }}>
                        <div style={{ fontSize:'11px', color:'rgba(200,190,180,0.85)', fontWeight:600 }}>Reaction Beaker</div>
                        <div style={{ fontSize:'10px', color:'#9a8a7a', marginTop:'2px', fontFamily:'monospace' }}
                          id="reactionStatus">{running ? currentStage.detail : stage > 0 ? '✓ Complete' : 'Ready'}</div>
                      </div>
                    </div>
                  </div>

                  {/* Stage detail */}
                  <div style={{ textAlign:'center', fontSize:'12px', color:'#9a8a7a', marginBottom:'1rem' }}>
                    {running ? currentStage.detail : stage >= rxn.stages.length - 1 && stage > 0 ? '✓ Complete — click Reset to run again' : 'Click ▶ Start to begin'}
                  </div>

                  {/* Stage pills */}
                  <div style={{ display:'flex', gap:'6px', flexWrap:'wrap', justifyContent:'center' }}>
                    {rxn.stages.map((s, i) => (
                      <div key={i} style={{ padding:'5px 12px', borderRadius:'20px', fontSize:'11px', fontWeight:600,
                        background: i <= stage ? s.pb : 'rgba(100,90,80,0.08)',
                        color: i <= stage ? s.pc : '#9a8a7a',
                        border: `1px solid ${i <= stage ? s.pbr : 'rgba(120,110,100,0.2)'}`,
                        transform: i === stage ? 'scale(1.06)' : 'scale(1)',
                        transition:'all 0.5s' }}>
                        {i+1}. {s.label}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── REACTION PROCEDURE ── */}
              <div style={{ marginTop:'1.5rem' }}>

                {/* Header */}
                <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'1rem' }}>
                  <span style={{ fontSize:'1rem' }}>📋</span>
                  <h4 style={{ fontSize:'0.95rem', fontWeight:600, color:'var(--text)' }}>
                    How to Perform This Experiment
                  </h4>
                  <span style={{ fontSize:'11px', color:'var(--muted)', background:'var(--bg2)', padding:'2px 10px', borderRadius:'20px', border:'1px solid var(--border)' }}>
                    Step by step
                  </span>
                </div>

                {/* Steps */}
                <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
                  {rxn.procedure.map((p, i) => (
                    <div key={i} style={{
                      display:'flex', gap:'14px', alignItems:'flex-start',
                      background:'var(--card)',
                      border:'1.5px solid var(--border)',
                      borderRadius:'12px',
                      padding:'14px 16px',
                      transition:'all 0.2s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor='var(--border2)'; e.currentTarget.style.transform='translateX(4px)' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.transform='translateX(0)' }}
                    >
                      {/* Step number circle */}
                      <div style={{
                        minWidth:'34px', height:'34px', borderRadius:'50%',
                        background:'var(--bg2)', border:'1.5px solid var(--border2)',
                        display:'flex', alignItems:'center', justifyContent:'center',
                        fontSize:'12px', fontWeight:700, color:'var(--muted)',
                        flexShrink:0
                      }}>
                        {p.step}
                      </div>

                      {/* Content */}
                      <div style={{ flex:1 }}>
                        <div style={{ display:'flex', alignItems:'center', gap:'7px', marginBottom:'5px' }}>
                          <span style={{ fontSize:'16px' }}>{p.emoji}</span>
                          <span style={{ fontSize:'0.88rem', fontWeight:600, color:'var(--text)' }}>{p.title}</span>
                        </div>
                        <p style={{ fontSize:'0.85rem', color:'var(--muted)', lineHeight:1.7, margin:0 }}>
                          {p.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Safety reminder */}
                <div style={{
                  marginTop:'1rem', padding:'12px 16px', borderRadius:'10px',
                  background:'rgba(180,50,50,0.05)',
                  border:'1px solid rgba(180,50,50,0.15)',
                  borderLeft:'3px solid #c05040',
                  display:'flex', gap:'10px', alignItems:'flex-start'
                }}>
                  <span style={{ fontSize:'16px', flexShrink:0 }}>⚠️</span>
                  <p style={{ fontSize:'12px', color:'#8a4030', lineHeight:1.6, margin:0 }}>
                    <strong>Safety reminder:</strong> Always wear safety goggles and gloves. Work in a ventilated space. Keep chemicals away from your face. Ask your teacher before starting.
                  </p>
                </div>
              </div>

              {/* Mark complete */}
              {!isCompleted('chem', rxnId) && (
                <button className="btn" onClick={handleComplete}
                  style={{ marginTop:'1rem', color:'#1a6030', borderColor:'rgba(50,140,70,0.3)', background:'rgba(50,140,70,0.06)' }}>
                  ✓ Mark as Completed
                </button>
              )}
            </div>
          )}

          {activeTab === 'prep' && <PrepTab rxn={rxn} />}
          {activeTab === 'script' && <ScriptTab rxn={rxn} />}
          {activeTab === 'science' && <ScienceTab rxn={rxn} />}
          {activeTab === 'safety' && <SafetyTab rxn={rxn} />}
          {activeTab === 'tips' && <TipsTab rxn={rxn} />}
        </div>
      </div>
    </div>
  )
}

// ─── SUB-TAB COMPONENTS ───────────────────────────────────────────────────────

const PREP_DATA = {
  chameleon: {
    rows:[['KMnO₄','0.30 g','100 mL distilled H₂O','Deep purple'],['Glucose','2.00 g','100 mL distilled H₂O','Clear'],['NaOH','2.00 g','100 mL distilled H₂O','Clear, exothermic']],
    note:'Use only distilled water — tap water chlorine reacts with permanganate. NaOH dissolution is exothermic; cool before use.'
  },
  iodine: {
    rows:[['KIO₃','0.214 g','100 mL H₂O','Solution A'],['Starch','5 mL soln','Add to A','Indicator'],['NaHSO₃','0.104 g','100 mL H₂O','Solution B'],['H₂SO₄','1–2 drops','Add to B','Acidify']],
    note:'Vary A:B ratio to change clock time. Cold water = slower clock. Warm = faster clock.'
  },
  elephant: {
    rows:[['H₂O₂ (30%)','50 mL','Cylinder','Reactant'],['Dish soap','1 tbsp','Cylinder','Foam agent'],['KI (sat.)','10 mL','Add last','Catalyst'],['Food colour','Optional','Cylinder','Visual effect']],
    note:'30% H₂O₂ causes skin burns — thick gloves mandatory. For students use 12% H₂O₂.'
  },
  bleach: {
    rows:[['Luminol','0.10 g','500 mL H₂O + NaOH','Solution A'],['NaOH','5 g','Add to A','Alkaline medium'],['H₂O₂ (3%)','50 mL','Separate','Add just before demo'],['Na₂CO₃','1 g (opt)','H₂O₂ bottle','Enhances glow']],
    note:'Darkness is essential — room lights off, 1 min dark adaptation. NaOH is corrosive.'
  }
}

function PrepTab({ rxn }) {
  const data = PREP_DATA[Object.keys(REACTIONS).find(k => REACTIONS[k] === rxn)] || PREP_DATA.chameleon
  return (
    <div>
      <div style={{ background:'var(--bg2)', border:'1.5px solid var(--border)', borderRadius:'12px', overflow:'hidden', marginBottom:'1.25rem' }}>
        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead>
            <tr style={{ background:'rgba(60,100,180,0.07)' }}>
              {['Chemical','Amount','Dissolve In','Appearance'].map(h => (
                <th key={h} style={{ padding:'9px 12px', textAlign:'left', fontSize:'11px', color:'#2c60a0', borderBottom:'1px solid var(--border)', fontWeight:600, letterSpacing:'1px' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, i) => (
              <tr key={i} style={{ borderBottom:'1px solid var(--border)' }}>
                {row.map((cell, j) => (
                  <td key={j} style={{ padding:'9px 12px', fontSize:'13px', color:'var(--text)' }}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ background:'rgba(60,100,180,0.05)', border:'1px solid rgba(60,100,180,0.15)', borderLeft:'3px solid #4a7aaa', borderRadius:'8px', padding:'1rem' }}>
        <div style={{ fontSize:'10px', fontWeight:600, color:'#3060a0', letterSpacing:'1px', marginBottom:'6px' }}>NOTES</div>
        <p style={{ fontSize:'13px', color:'#5a4a3e', lineHeight:1.7 }}>{data.note}</p>
      </div>
    </div>
  )
}

const SCRIPT_DATA = {
  chameleon: [
    { num:'01', color:'#5040a0', title:'Alkaline medium', body:'Pour NaOH. pH ≈ 13.', script:'"Without this, the reaction skips to brown sludge. OH⁻ ions are the conductor of this colour orchestra."' },
    { num:'02', color:'#7030a0', title:'Add KMnO₄ → Purple', body:'Pour slowly. Observe 20–30 s.', script:'"Mn⁷⁺ — maximum state. It is hungry to reclaim 7 electrons. That hunger drives every change ahead."' },
    { num:'03', color:'#1040c0', title:'Glucose → Blue', body:'Add dropwise. Swirl.', script:'"Blue! Mn just fell from +7 to +6. First reduction complete."' },
    { num:'04', color:'#0a6828', title:'Continue → Green', body:'More glucose. Blue → green.', script:'"Green — Mn at +5. Each electron drop paints a different colour."' },
    { num:'05', color:'#7a5800', title:'Remaining → Yellow', body:'Pour all at once.', script:'"Yellow — Mn at +4. Brown cloudiness = MnO₂ precipitating."' },
    { num:'06', color:'#6a5a50', title:'Wait → Colourless', body:'Stand 1–2 min.', script:'"Mn²⁺ — colourless. Five visible stages, one element. That is the Chameleon."' },
  ],
  iodine: [
    { num:'01', color:'#2c60a0', title:'Prepare both solutions', body:'Solution A: KIO₃ + starch. Solution B: NaHSO₃ + H₂SO₄.', script:'"Two completely colourless solutions. Chemistry is racing beneath the surface."' },
    { num:'02', color:'#7a6010', title:'Mix & start timer', body:'Pour A into B simultaneously.', script:'"The clock is ticking. Bisulfite neutralises every I₂ molecule — but it is running out."' },
    { num:'03', color:'#1818a0', title:'SWITCH — Blue-black!', body:'Sudden deep colour. Stop timer.', script:'"The moment bisulfite is gone, free I₂ floods in and binds starch — the clock has struck!"' },
    { num:'04', color:'#5040a0', title:'Vary temperature', body:'Reheat or cool. Repeat.', script:'"What happens to clock time at 35°C? Activation energy — Arrhenius equation in action."' },
  ],
  elephant: [
    { num:'01', color:'#3060a0', title:'Prepare cylinder', body:'50 mL H₂O₂ + soap + colour.', script:'"H₂O₂ wants to decompose but is stable at room temp. We need a shortcut."' },
    { num:'02', color:'#1860b0', title:'Pour KI — stand back!', body:'Pour KI quickly. Step back.', script:'"The activation barrier drops. Decomposition rate jumps thousands of times. Here we go!"' },
    { num:'03', color:'#3070a0', title:'Touch the foam', body:'After 10 s, touch bare hand.', script:'"Feel it — warm! Exothermic. ΔH = −98 kJ/mol. The foam is harmless soapy water + O₂."' },
    { num:'04', color:'#506050', title:'Glowing splint test', body:'Insert glowing splint in foam.', script:'"It relights — confirming oxygen. We just made a lot of it very fast."' },
  ],
  bleach: [
    { num:'01', color:'#5040a0', title:'Prepare luminol solution', body:'Luminol in NaOH. Colourless.', script:'"When this molecule loses electrons it does not release heat — it releases light."' },
    { num:'02', color:'#2a70b0', title:'Darken the room', body:'Lights off. 30–60 s adaptation.', script:'"Give your eyes a moment. Chemistry is about to produce light without any heat source."' },
    { num:'03', color:'#0060c0', title:'Pour H₂O₂ — glow!', body:'Slowly pour. Blue-green appears.', script:'"The excited 3-APA* molecule relaxes and emits a photon — 425 nanometres. Blue-green light."' },
    { num:'04', color:'#3070a0', title:'Forensic link', body:'Glow fades in 30–60 s.', script:'"This exact reaction reveals trace blood at crime scenes. Luminol reacts with iron in haemoglobin."' },
  ]
}

function ScriptTab({ rxn }) {
  const key = Object.keys(REACTIONS).find(k => REACTIONS[k] === rxn)
  const steps = SCRIPT_DATA[key] || SCRIPT_DATA.chameleon
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
      {steps.map(s => (
        <div key={s.num} style={{ background:'var(--card)', border:'1.5px solid var(--border)', borderRadius:'12px', padding:'1rem', transition:'all 0.2s' }}>
          <div style={{ display:'flex', gap:'12px', alignItems:'flex-start', marginBottom:'10px' }}>
            <div style={{ minWidth:'36px', height:'36px', borderRadius:'8px', background:`${s.color}18`, color:s.color,
              display:'flex', alignItems:'center', justifyContent:'center', fontSize:'13px', fontWeight:700 }}>{s.num}</div>
            <div>
              <div style={{ fontWeight:600, fontSize:'0.9rem', marginBottom:'3px' }}>{s.title}</div>
              <div style={{ fontSize:'0.83rem', color:'var(--muted)' }}>{s.body}</div>
            </div>
          </div>
          <div style={{ background:`${s.color}08`, border:`1px solid ${s.color}25`, borderLeft:`3px solid ${s.color}`, borderRadius:'8px', padding:'10px 12px' }}>
            <div style={{ fontSize:'10px', fontWeight:600, color:s.color, letterSpacing:'1px', marginBottom:'4px' }}>🗣 TEACHER SAYS:</div>
            <p style={{ fontSize:'13px', color:'#5a4a3e', fontStyle:'italic', lineHeight:1.7 }}>{s.script}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

function ScienceTab({ rxn }) {
  return (
    <div>
      <p style={{ fontSize:'0.9rem', color:'var(--muted)', lineHeight:1.7, marginBottom:'1.25rem' }}>
        Each colour change corresponds to a discrete reduction of manganese. The table maps every visible stage to its chemistry.
      </p>
      <div style={{ background:'var(--bg2)', border:'1.5px solid var(--border)', borderRadius:'12px', overflow:'hidden', marginBottom:'1.25rem' }}>
        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead>
            <tr style={{ background:'rgba(255,255,255,0.04)' }}>
              {['Stage','Colour','Species','What is happening'].map(h => (
                <th key={h} style={{ padding:'9px 12px', textAlign:'left', fontSize:'11px', color:'var(--muted)', borderBottom:'1px solid var(--border)', fontWeight:600, letterSpacing:'1px' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rxn.stages.map((s, i) => (
              <tr key={i} style={{ borderBottom:'1px solid var(--border)' }}>
                <td style={{ padding:'8px 12px', fontSize:'13px', color:'var(--muted)' }}>{i+1}</td>
                <td style={{ padding:'8px 12px' }}>
                  <span style={{ padding:'2px 10px', borderRadius:'12px', background:s.pb, color:s.pc, fontSize:'12px', fontWeight:600 }}>{s.label.split('—')[0].trim()}</span>
                </td>
                <td style={{ padding:'8px 12px', fontSize:'12px', fontFamily:'var(--mono)', color:'var(--muted)' }}>{s.label.split('—')[1]?.trim() || '—'}</td>
                <td style={{ padding:'8px 12px', fontSize:'13px', color:'var(--muted)' }}>{s.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ background:'#1c1a18', border:'1px solid #3a3430', borderLeft:'3px solid #7060a8', borderRadius:'10px', padding:'1.1rem' }}>
        <div style={{ fontSize:'11px', color:'#9a8a7a', letterSpacing:'1px', marginBottom:'8px' }}>NET EQUATION</div>
        <div style={{ fontFamily:'var(--mono)', fontSize:'0.88rem', color:'#c8b8f0' }}>{rxn.equation}</div>
      </div>
    </div>
  )
}

function SafetyTab({ rxn }) {
  return (
    <div>
      <div style={{ background:'rgba(180,50,50,0.05)', border:'1px solid rgba(180,50,50,0.2)', borderLeft:'3px solid #a03030', borderRadius:'8px', padding:'1rem', marginBottom:'1.25rem' }}>
        <div style={{ fontSize:'10px', fontWeight:600, color:'#a03030', letterSpacing:'1px', marginBottom:'6px' }}>⚠ HAZARD SUMMARY</div>
        <p style={{ fontSize:'13px', color:'#5a4a3e', lineHeight:1.7 }}>Always wear chemical-splash goggles, nitrile gloves, and a lab coat. Reagents in this experiment may be corrosive or oxidising. Never work alone. Eye-wash station must be within 10 metres.</p>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:'10px' }}>
        {[['👓','Safety Goggles','MANDATORY — chemical splash risk'],['🧤','Nitrile Gloves','MANDATORY — corrosive/staining reagents'],['🥼','Lab Coat','MANDATORY — protect clothing'],['💨','Ventilation','RECOMMENDED — fumes possible']].map(([icon,title,text]) => (
          <div key={title} style={{ background:'var(--card)', border:'1.5px solid var(--border)', borderRadius:'10px', padding:'12px' }}>
            <div style={{ fontSize:'1.4rem', marginBottom:'6px' }}>{icon}</div>
            <div style={{ fontWeight:600, fontSize:'13px', marginBottom:'3px' }}>{title}</div>
            <div style={{ fontSize:'12px', color:'var(--muted)' }}>{text}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function TipsTab({ rxn }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
      {[
        { icon:'🧊', title:'Temperature Control', color:'#1040c0', tip:'Chill solutions to 5–10°C in ice bath. Reaction slows 2–3× — dramatic stages last longer.' },
        { icon:'💧', title:'Reduce Concentration', color:'#0a6828', tip:'Halve the reagent concentration. Add very slowly dropwise from a burette for maximum control.' },
        { icon:'🔬', title:'Stepwise Addition', color:'#7a5800', tip:'Use a burette to add in 4 equal portions. Teacher controls each colour transition on cue.' },
        { icon:'🎨', title:'White Background', color:'#5040a0', tip:'Place white card behind the beaker. Colour contrast is dramatically increased — clearer for audience.' },
      ].map(t => (
        <div key={t.title} style={{ background:'var(--card)', border:'1.5px solid var(--border)', borderRadius:'12px', padding:'1rem', display:'flex', gap:'12px', alignItems:'flex-start', transition:'all 0.2s' }}>
          <div style={{ width:'40px', height:'40px', borderRadius:'10px', background:`${t.color}12`,
            display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.3rem', flexShrink:0 }}>{t.icon}</div>
          <div>
            <div style={{ fontWeight:600, fontSize:'0.9rem', marginBottom:'4px', color:t.color }}>{t.title}</div>
            <div style={{ fontSize:'13px', color:'var(--muted)', lineHeight:1.6 }}>{t.tip}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
