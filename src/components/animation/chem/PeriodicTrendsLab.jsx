import { useState } from 'react'
import { ChemShell, DarkPanel, ControlBar, InfoChip } from './_shared'

// Interactive periodic table for grades 9 — first 20 elements,
// arranged in their correct periods/groups. Click an element →
// info panel. Choose a "trend" radio → cells colour-shade by that
// property and animated arrows show the direction of increase.

// Data (Z, symbol, name, group, period, mass, e-config, category,
// atomic radius pm, ionisation energy kJ/mol, electronegativity)
const ELEMENTS = [
  // group, period (1-indexed)
  { Z:1,  s:'H',  n:'Hydrogen',   g:1,  p:1, m:1,    cfg:'1',         cat:'nm', r:53,  ie:1312, en:2.20 },
  { Z:2,  s:'He', n:'Helium',     g:18, p:1, m:4,    cfg:'2',         cat:'ng', r:31,  ie:2372, en:0    },

  { Z:3,  s:'Li', n:'Lithium',    g:1,  p:2, m:7,    cfg:'2,1',       cat:'am', r:167, ie:520,  en:0.98 },
  { Z:4,  s:'Be', n:'Beryllium',  g:2,  p:2, m:9,    cfg:'2,2',       cat:'ae', r:112, ie:899,  en:1.57 },
  { Z:5,  s:'B',  n:'Boron',      g:13, p:2, m:11,   cfg:'2,3',       cat:'ml', r:87,  ie:801,  en:2.04 },
  { Z:6,  s:'C',  n:'Carbon',     g:14, p:2, m:12,   cfg:'2,4',       cat:'nm', r:67,  ie:1086, en:2.55 },
  { Z:7,  s:'N',  n:'Nitrogen',   g:15, p:2, m:14,   cfg:'2,5',       cat:'nm', r:56,  ie:1402, en:3.04 },
  { Z:8,  s:'O',  n:'Oxygen',     g:16, p:2, m:16,   cfg:'2,6',       cat:'nm', r:48,  ie:1314, en:3.44 },
  { Z:9,  s:'F',  n:'Fluorine',   g:17, p:2, m:19,   cfg:'2,7',       cat:'hg', r:42,  ie:1681, en:3.98 },
  { Z:10, s:'Ne', n:'Neon',       g:18, p:2, m:20,   cfg:'2,8',       cat:'ng', r:38,  ie:2081, en:0    },

  { Z:11, s:'Na', n:'Sodium',     g:1,  p:3, m:23,   cfg:'2,8,1',     cat:'am', r:190, ie:496,  en:0.93 },
  { Z:12, s:'Mg', n:'Magnesium',  g:2,  p:3, m:24,   cfg:'2,8,2',     cat:'ae', r:145, ie:738,  en:1.31 },
  { Z:13, s:'Al', n:'Aluminium',  g:13, p:3, m:27,   cfg:'2,8,3',     cat:'pm', r:118, ie:578,  en:1.61 },
  { Z:14, s:'Si', n:'Silicon',    g:14, p:3, m:28,   cfg:'2,8,4',     cat:'ml', r:111, ie:786,  en:1.90 },
  { Z:15, s:'P',  n:'Phosphorus', g:15, p:3, m:31,   cfg:'2,8,5',     cat:'nm', r:98,  ie:1012, en:2.19 },
  { Z:16, s:'S',  n:'Sulfur',     g:16, p:3, m:32,   cfg:'2,8,6',     cat:'nm', r:88,  ie:1000, en:2.58 },
  { Z:17, s:'Cl', n:'Chlorine',   g:17, p:3, m:35.5, cfg:'2,8,7',     cat:'hg', r:79,  ie:1251, en:3.16 },
  { Z:18, s:'Ar', n:'Argon',      g:18, p:3, m:40,   cfg:'2,8,8',     cat:'ng', r:71,  ie:1521, en:0    },

  { Z:19, s:'K',  n:'Potassium',  g:1,  p:4, m:39,   cfg:'2,8,8,1',   cat:'am', r:243, ie:419,  en:0.82 },
  { Z:20, s:'Ca', n:'Calcium',    g:2,  p:4, m:40,   cfg:'2,8,8,2',   cat:'ae', r:194, ie:590,  en:1.00 },
]

const CATEGORY = {
  am: { label:'Alkali metal',         color:'#e87878' },
  ae: { label:'Alkaline-earth metal', color:'#e8a878' },
  pm: { label:'Post-transition metal',color:'#c8a868' },
  ml: { label:'Metalloid',            color:'#a8b878' },
  nm: { label:'Non-metal',            color:'#88c098' },
  hg: { label:'Halogen',              color:'#78b8d8' },
  ng: { label:'Noble gas',            color:'#a888d8' },
}

const TRENDS = [
  { id:'cat',  label:'By Category',         pick: e => null,                tip:'Group elements by behaviour.' },
  { id:'r',    label:'Atomic Radius',       pick: e => e.r,  unit:'pm',     tip:'Decreases → across a period;  Increases ↓ down a group.' },
  { id:'ie',   label:'Ionization Energy',   pick: e => e.ie, unit:'kJ/mol', tip:'Increases → across a period;  Decreases ↓ down a group.' },
  { id:'en',   label:'Electronegativity',   pick: e => e.en === 0 ? null : e.en, unit:'(Pauling)', tip:'Increases → across a period;  Decreases ↓ down a group. F is highest.' },
]

const MNEMONICS = {
  am:'"H Li Na K Rb Cs Fr"  — Happy Larry Never Knew Robert\'s Cousin Frank.',
  hg:'"F Cl Br I At"         — Funny Cats Bring In Aunts.',
  ng:'"He Ne Ar Kr Xe Rn"    — Henry Never Asks Karen Xtra Records.',
}

export default function PeriodicTrendsLab() {
  const [trend, setTrend]   = useState('cat')
  const [picked, setPicked] = useState(null)
  const [hover,  setHover]  = useState(null)

  const trendDef = TRENDS.find(t => t.id === trend)
  const values   = ELEMENTS.map(trendDef.pick).filter(v => v != null)
  const vMin = Math.min(...values), vMax = Math.max(...values)

  function shade(e) {
    if (trend === 'cat') return CATEGORY[e.cat].color
    const v = trendDef.pick(e)
    if (v == null) return '#222'
    const t = (v - vMin) / (vMax - vMin)
    // gradient from blue (low) → red (high)
    const r = Math.round(60 + t * 200)
    const g = Math.round(120 - t * 60)
    const b = Math.round(200 - t * 160)
    return `rgb(${r},${g},${b})`
  }

  // Build 7 group columns (1, 2, 13–18) × 4 periods. Group 1=col0, 2=col1, 13..18=col2..7
  function colFor(g) {
    if (g === 1) return 0
    if (g === 2) return 1
    return g - 11   // 13→2, …, 18→7
  }

  const COLS = 8
  const ROWS = 4
  const cellW = 56, cellH = 60
  // 18-group label set to display as header
  const groupLabels = ['1', '2', '13', '14', '15', '16', '17', '18']

  function cellInfo(e) {
    const v = trendDef.pick(e)
    if (trend === 'cat' || v == null) return ''
    return `${v} ${trendDef.unit || ''}`
  }

  return (
    <ChemShell title="Interactive Periodic Table — First 20 Elements"
      subtitle="Click any element to see its details. Switch the colour scheme to visualise trends — atomic radius, ionisation energy, or electronegativity. Arrows show the direction of increase."
      type="Periodic Table"
      equation="Across a period →   IE & EN ↑   ·   Atomic radius ↓\nDown a group ↓     Atomic radius ↑   ·   IE & EN ↓"
      tags={[['Modern Periodic Law','#5040a0'],['Trends','#a07030'],['Class 9 Ch.3','#1a6030']]}
      procedure={[
        { step:1, emoji:'📊', title:'Pick a colouring', text:'Switch between Category, Atomic Radius, Ionisation Energy, Electronegativity.' },
        { step:2, emoji:'🖱️', title:'Click an element', text:'See its symbol, atomic number, mass, electron configuration, and group/period.' },
        { step:3, emoji:'➡️', title:'Read the arrows', text:'Across a period: IE & electronegativity rise, radius shrinks. Down a group: opposite.' },
        { step:4, emoji:'🧠', title:'Use mnemonics', text:'Alkali metals: "Happy Larry Never Knew Robert\'s Cousin Frank" (H Li Na K Rb Cs Fr). Halogens: "Funny Cats Bring In Aunts" (F Cl Br I At).' },
      ]}>
      <DarkPanel padding="0">
        <ControlBar onReset={() => { setPicked(null); setTrend('cat') }} extra={
          <div style={{ display:'flex', gap:'6px', flexWrap:'wrap' }}>
            {TRENDS.map(t => (
              <button key={t.id} onClick={() => setTrend(t.id)}
                style={{ padding:'5px 10px', borderRadius:'18px', cursor:'pointer',
                  border:`1.5px solid ${trend===t.id ? '#7060a8' : '#3a3430'}`,
                  background: trend===t.id ? 'rgba(112,96,168,0.15)' : '#242220',
                  color: trend===t.id ? '#c8b8f0' : '#9a8a7a',
                  fontSize:'11px', fontWeight:600 }}>{t.label}</button>
            ))}
          </div>
        } />
        <div style={{ padding:'1.25rem' }}>
          <div style={{ fontSize:'10px', color:'#9a8a7a', marginBottom:'10px',
            background:'#1c1a18', border:'1px solid #3a3430', borderRadius:'8px',
            padding:'8px 12px' }}>
            <b style={{ color:'#c8b090' }}>{trendDef.label}:</b> {trendDef.tip}
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 250px', gap:'1.25rem',
            alignItems:'start' }}>

            <svg viewBox={`0 0 ${COLS * cellW + 30} ${ROWS * cellH + 90}`}
              style={{ width:'100%', height:'auto', maxHeight:'500px',
                background:'#0e0d0a', borderRadius:'10px' }}>
              {/* Group headers */}
              {groupLabels.map((lbl, i) => (
                <text key={i} x={20 + i * cellW + cellW / 2} y={18}
                  textAnchor="middle" fontSize="9" fill="#7a6a5e" fontWeight="700">
                  {lbl}
                </text>
              ))}
              {/* Period labels */}
              {Array.from({ length: ROWS }, (_, p) => (
                <text key={p} x={10} y={40 + p * cellH + cellH / 2} fontSize="9"
                  fill="#7a6a5e" fontWeight="700" textAnchor="middle">{p + 1}</text>
              ))}

              {/* Trend arrows */}
              <line x1={20 + cellW * 0.5} y1={ROWS * cellH + 60}
                x2={20 + cellW * (COLS - 0.5)} y2={ROWS * cellH + 60}
                stroke="#e8a878" strokeWidth="1.2" markerEnd="url(#arrR)" />
              <text x={20 + cellW * COLS / 2} y={ROWS * cellH + 78} textAnchor="middle"
                fontSize="9" fill="#e8a878">
                {trend === 'r'  ? 'radius ↓ (decreases)' :
                 trend === 'ie' ? 'IE ↑ (increases)' :
                 trend === 'en' ? 'EN ↑ (increases)' :
                 'across a period →'}
              </text>
              <line x1={20 + cellW * 0.5} y1={30 + cellH * 0.4}
                x2={20 + cellW * 0.5} y2={30 + cellH * (ROWS - 0.5)}
                stroke="#88c8ff" strokeWidth="1.2" markerEnd="url(#arrD)" />
              <text x={5} y={30 + cellH * ROWS - 10} fontSize="9" fill="#88c8ff"
                writingMode="tb">
                {trend === 'r'  ? 'r ↑' :
                 trend === 'ie' ? 'IE ↓' :
                 trend === 'en' ? 'EN ↓' :
                 'down ↓'}
              </text>

              <defs>
                <marker id="arrR" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#e8a878" />
                </marker>
                <marker id="arrD" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#88c8ff" />
                </marker>
              </defs>

              {/* Cells */}
              {ELEMENTS.map(e => {
                const c = colFor(e.g), r = e.p - 1
                const x = 20 + c * cellW, y = 30 + r * cellH
                const isHover = hover === e.Z
                const isPicked = picked && picked.Z === e.Z
                const fill = shade(e)
                return (
                  <g key={e.Z}
                    onClick={() => setPicked(e)}
                    onMouseEnter={() => setHover(e.Z)}
                    onMouseLeave={() => setHover(null)}
                    style={{ cursor:'pointer' }}>
                    <rect x={x + 2} y={y + 2} width={cellW - 4} height={cellH - 4}
                      rx="5" fill={fill}
                      stroke={isPicked ? '#fff' : isHover ? '#c8b8f0' : '#000'}
                      strokeWidth={isPicked ? 2 : isHover ? 1.4 : 0.8}
                      opacity={isHover || isPicked ? 1 : 0.92} />
                    <text x={x + cellW / 2} y={y + 17} textAnchor="middle"
                      fontSize="8" fill="rgba(0,0,0,0.7)" fontWeight="600">{e.Z}</text>
                    <text x={x + cellW / 2} y={y + 33} textAnchor="middle"
                      fontSize="14" fontWeight="800" fill="#1c1a18">{e.s}</text>
                    <text x={x + cellW / 2} y={y + 46} textAnchor="middle"
                      fontSize="7" fill="rgba(0,0,0,0.65)">{e.n.length > 8 ? e.s : e.n}</text>
                    {trend !== 'cat' && (
                      <text x={x + cellW / 2} y={y + 56} textAnchor="middle"
                        fontSize="7" fill="rgba(0,0,0,0.55)" fontFamily="monospace">
                        {cellInfo(e)}
                      </text>
                    )}
                  </g>
                )
              })}
            </svg>

            {/* Right panel: details + legend */}
            <div>
              {picked ? (
                <div style={{ background:'#1c1a18', border:`2px solid ${shade(picked)}`,
                  borderRadius:'12px', padding:'14px' }}>
                  <div style={{ display:'flex', justifyContent:'space-between',
                    alignItems:'baseline', marginBottom:'8px' }}>
                    <div style={{ fontSize:'30px', fontWeight:800, color:'#fff',
                      lineHeight:1 }}>{picked.s}</div>
                    <div style={{ fontSize:'12px', color:'#9a8a7a' }}>Z = {picked.Z}</div>
                  </div>
                  <div style={{ fontSize:'13px', color:'#c8b090', marginBottom:'10px',
                    fontWeight:600 }}>{picked.n}</div>
                  {[
                    ['Atomic mass',     picked.m],
                    ['Group',           picked.g],
                    ['Period',          picked.p],
                    ['Configuration',   picked.cfg],
                    ['Category',        CATEGORY[picked.cat].label],
                    ['Atomic radius',   picked.r + ' pm'],
                    ['Ionisation E',    picked.ie + ' kJ/mol'],
                    ['Electronegativity', picked.en === 0 ? '—' : picked.en],
                  ].map(([k,v]) => (
                    <div key={k} style={{ display:'flex', justifyContent:'space-between',
                      fontSize:'11px', padding:'3px 0', color:'#c8b090',
                      fontFamily:'var(--mono)' }}>
                      <span style={{ color:'#7a6a5e' }}>{k}</span>
                      <span style={{ fontWeight:600 }}>{v}</span>
                    </div>
                  ))}
                  {MNEMONICS[picked.cat] && (
                    <div style={{ marginTop:'10px', fontSize:'10px', color:'#a888d8',
                      lineHeight:1.6, fontStyle:'italic' }}>
                      🧠 {MNEMONICS[picked.cat]}
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ background:'#1c1a18', border:'1.5px dashed #3a3430',
                  borderRadius:'12px', padding:'18px', textAlign:'center',
                  color:'#7a6a5e', fontSize:'11px' }}>
                  Click any element above to see details.
                </div>
              )}

              <div style={{ marginTop:'10px', background:'#1c1a18', border:'1px solid #3a3430',
                borderRadius:'10px', padding:'10px' }}>
                <div style={{ fontSize:'10px', color:'#9a8a7a', letterSpacing:'1px',
                  marginBottom:'8px' }}>LEGEND</div>
                {trend === 'cat'
                  ? Object.entries(CATEGORY).map(([k, v]) => (
                      <div key={k} style={{ display:'flex', alignItems:'center', gap:'8px',
                        fontSize:'11px', padding:'2px 0', color:'#c8b090' }}>
                        <span style={{ width:'14px', height:'14px', background:v.color,
                          borderRadius:'3px', border:'1px solid #000' }} />
                        {v.label}
                      </div>
                    ))
                  : (
                    <div>
                      <div style={{ height:'10px', borderRadius:'5px', marginBottom:'6px',
                        background:'linear-gradient(90deg, rgb(60,120,200), rgb(140,90,120), rgb(255,60,40))' }} />
                      <div style={{ display:'flex', justifyContent:'space-between',
                        fontSize:'10px', color:'#7a6a5e' }}>
                        <span>{vMin} {trendDef.unit}</span>
                        <span>{vMax} {trendDef.unit}</span>
                      </div>
                    </div>
                  )}
              </div>
            </div>
          </div>

          <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', marginTop:'1rem' }}>
            <InfoChip color="#5040a0">Period = number of shells</InfoChip>
            <InfoChip color="#a07030">Group = valence electrons (main groups)</InfoChip>
            <InfoChip color="#1a6030">F has highest EN (3.98)</InfoChip>
          </div>
        </div>
      </DarkPanel>
    </ChemShell>
  )
}
