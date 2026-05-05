import { useState, useRef, useEffect } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useProgress } from '../../hooks/useProgress'

const ANIMAL_ORGANELLES = [
  { name:'Nucleus', color:'#6366f1', desc:'Control centre. Contains DNA. Directs all cellular activities.', x:0.5, y:0.45, size:58 },
  { name:'Mitochondria', color:'#f97316', desc:'Powerhouse — produces ATP via cellular respiration. Has inner cristae membranes.', x:0.72, y:0.38, size:26 },
  { name:'Golgi Apparatus', color:'#f59e0b', desc:'Protein packaging centre. Modifies and sorts proteins into vesicles.', x:0.65, y:0.6, size:35 },
  { name:'Lysosome', color:'#ef4444', desc:'Contains digestive enzymes. Breaks down waste and cellular debris.', x:0.75, y:0.62, size:15 },
  { name:'Ribosome', color:'#60a5fa', desc:'Protein synthesis. Translates mRNA into polypeptide chains.', x:0.4, y:0.28, size:7 },
  { name:'Centriole', color:'#14b8a6', desc:'Forms mitotic spindle during cell division. Absent in plant cells.', x:0.55, y:0.72, size:13 },
  { name:'Rough ER', color:'#ec4899', desc:'Studded with ribosomes. Synthesises proteins for export.', x:0.34, y:0.35, size:38 },
  { name:'Smooth ER', color:'#db2777', desc:'Synthesises lipids and phospholipids. Detoxifies drugs.', x:0.28, y:0.55, size:32 },
]

const PLANT_ORGANELLES = [
  { name:'Nucleus', color:'#6366f1', desc:'Control centre pushed to periphery by the large vacuole.', x:0.28, y:0.3, size:52 },
  { name:'Chloroplast', color:'#22c55e', desc:'Site of photosynthesis. Contains chlorophyll in thylakoid membranes.', x:0.65, y:0.4, size:34 },
  { name:'Central Vacuole', color:'#3b82f6', desc:'Up to 90% of cell volume. Maintains turgor pressure and stores nutrients.', x:0.52, y:0.52, size:88 },
  { name:'Mitochondria', color:'#f97316', desc:'Powers cellular respiration in plant cells too.', x:0.35, y:0.64, size:24 },
  { name:'Golgi Apparatus', color:'#f59e0b', desc:'Active in plant cells for cell wall synthesis.', x:0.18, y:0.56, size:28 },
  { name:'Ribosome', color:'#60a5fa', desc:'Present in cytoplasm and inside chloroplasts.', x:0.42, y:0.2, size:7 },
]

export default function CellMorphology() {
  const { user } = useAuth()
  const { markCompleted, isCompleted } = useProgress(user?.id)
  const [cellType, setCellType] = useState('animal')
  const [selectedOrg, setSelectedOrg] = useState(null)
  const [autoRotate, setAutoRotate]   = useState(true)
  const [wikiImg, setWikiImg]         = useState(null)
  const [wikiLoading, setWikiLoading] = useState(true)
  const [wikiCaption, setWikiCaption] = useState('')
  const canvasRef  = useRef(null)
  const rotRef     = useRef(0)
  const rafRef     = useRef(null)
  const dragging   = useRef(false)
  const lastX      = useRef(0)

  const organelles = cellType === 'animal' ? ANIMAL_ORGANELLES : PLANT_ORGANELLES

  useEffect(() => { fetchWiki(cellType) }, [cellType])
  useEffect(() => {
    draw()
    return () => cancelAnimationFrame(rafRef.current)
  }, [cellType, autoRotate, selectedOrg])

  async function fetchWiki(type) {
    setWikiLoading(true); setWikiImg(null)
    const page = type === 'animal' ? 'Animal_cell' : 'Plant_cell'
    try {
      const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${page}`)
      const data = await res.json()
      if (data.thumbnail?.source) {
        setWikiImg(data.thumbnail.source.replace(/\/\d+px-/, '/600px-'))
        setWikiCaption(`${type === 'animal' ? 'Animal' : 'Plant'} cell — Wikipedia / Wikimedia Commons`)
      }
    } catch (e) {}
    setWikiLoading(false)
  }

  function draw() {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const W = canvas.width, H = canvas.height
    ctx.clearRect(0, 0, W, H)
    ctx.fillStyle = '#ede5da'; ctx.fillRect(0, 0, W, H)
    const cx = W / 2, cy = H / 2
    const R = Math.min(W, H) * 0.38
    const skew = Math.sin(rotRef.current) * 0.28
    const orgs = cellType === 'animal' ? ANIMAL_ORGANELLES : PLANT_ORGANELLES

    // Cell body
    const grad = ctx.createRadialGradient(cx - R*0.2, cy - R*0.2, R*0.05, cx, cy, R)
    grad.addColorStop(0, cellType==='animal' ? 'rgba(74,122,170,0.22)' : 'rgba(60,130,70,0.22)')
    grad.addColorStop(1, cellType==='animal' ? 'rgba(40,60,120,0.28)' : 'rgba(30,80,40,0.28)')
    ctx.fillStyle = grad
    if (cellType === 'plant') {
      ctx.fillRect(cx - R, cy - R*0.85, R*2, R*0.85*2)
      ctx.strokeStyle = 'rgba(60,130,70,0.7)'; ctx.lineWidth = 10
      ctx.strokeRect(cx - R - 8, cy - R*0.85 - 8, R*2+16, R*0.85*2+16)
    } else {
      ctx.beginPath(); ctx.ellipse(cx + skew*R*0.4, cy, R, R*0.85, 0, 0, Math.PI*2); ctx.fill()
      ctx.strokeStyle = 'rgba(74,122,170,0.7)'; ctx.lineWidth = 2; ctx.stroke()
    }

    // Organelles
    orgs.forEach(org => {
      const ox = cx + (org.x - 0.5)*R*2 + skew*R*(org.x - 0.5)
      const oy = cy + (org.y - 0.5)*R*1.7
      ctx.save()
      ctx.shadowColor = org.color; ctx.shadowBlur = 10
      if (org.name === 'Nucleus') {
        const ng = ctx.createRadialGradient(ox-org.size*0.2, oy-org.size*0.2, 2, ox, oy, org.size)
        ng.addColorStop(0, org.color+'cc'); ng.addColorStop(1, org.color+'44')
        ctx.fillStyle = ng
        ctx.beginPath(); ctx.ellipse(ox, oy, org.size, org.size*0.85, 0.1, 0, Math.PI*2); ctx.fill()
        ctx.strokeStyle = org.color; ctx.lineWidth = selectedOrg?.name === org.name ? 3 : 1.5; ctx.stroke()
      } else if (org.name === 'Chloroplast') {
        ctx.fillStyle = org.color+'55'; ctx.strokeStyle = org.color; ctx.lineWidth = 1.5
        ctx.beginPath(); ctx.ellipse(ox, oy, org.size, org.size*0.55, 0.15, 0, Math.PI*2); ctx.fill(); ctx.stroke()
        ctx.fillStyle = org.color+'cc'
        for (let i=0;i<3;i++) for (let j=0;j<4;j++) ctx.fillRect(ox-18+i*13, oy-6+j*4, 9, 3)
      } else if (org.name === 'Central Vacuole') {
        const vg = ctx.createRadialGradient(ox, oy, 5, ox, oy, org.size)
        vg.addColorStop(0, 'rgba(59,130,246,0.25)'); vg.addColorStop(1, 'rgba(59,130,246,0.06)')
        ctx.fillStyle = vg; ctx.strokeStyle = 'rgba(59,130,246,0.45)'; ctx.lineWidth = 1.5
        ctx.setLineDash([4,4])
        ctx.beginPath(); ctx.ellipse(ox, oy+12, org.size, org.size*0.72, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke()
        ctx.setLineDash([])
      } else if (org.name.includes('ER')) {
        ctx.strokeStyle = org.color; ctx.lineWidth = org.name.includes('Rough') ? 3.5 : 2.5
        ctx.setLineDash(org.name.includes('Smooth') ? [5,3] : [])
        ctx.beginPath()
        for (let i=0;i<3;i++) {
          const yy = oy - org.size/2 + i*org.size/2.5
          ctx.moveTo(ox - org.size, yy); ctx.bezierCurveTo(ox - org.size/2, yy-10, ox+org.size/2, yy+10, ox+org.size, yy)
        }
        ctx.stroke(); ctx.setLineDash([])
      } else if (org.name === 'Golgi Apparatus') {
        ctx.strokeStyle = org.color; ctx.lineWidth = 3.5
        for (let i=0;i<4;i++) {
          const yy = oy - org.size/2 + i*org.size/3.5; const sc = 1 - i*0.08
          ctx.beginPath(); ctx.ellipse(ox, yy, org.size*sc, 5*sc, 0, 0, Math.PI*2); ctx.stroke()
        }
      } else if (org.name === 'Mitochondria') {
        ctx.fillStyle = org.color+'55'; ctx.strokeStyle = org.color; ctx.lineWidth = 1.5
        ctx.beginPath(); ctx.ellipse(ox, oy, org.size, org.size*0.6, 0.2, 0, Math.PI*2); ctx.fill(); ctx.stroke()
        ctx.strokeStyle = org.color+'aa'; ctx.lineWidth = 1.2
        for (let i=0;i<3;i++) { const xx=ox-org.size+i*org.size/1.5; ctx.beginPath(); ctx.moveTo(xx, oy-org.size*0.35); ctx.quadraticCurveTo(xx+5,oy,xx,oy+org.size*0.35); ctx.stroke() }
      } else {
        ctx.fillStyle = org.color + (org.name==='Ribosome'?'ff':'66')
        ctx.strokeStyle = org.color; ctx.lineWidth = 1.2
        ctx.beginPath(); ctx.arc(ox, oy, org.size, 0, Math.PI*2); ctx.fill()
        if (org.name!=='Ribosome') ctx.stroke()
        if (org.name==='Ribosome') { [[-20,-14],[25,18],[-30,22]].forEach(([dx,dy]) => { ctx.beginPath(); ctx.arc(ox+dx,oy+dy,org.size,0,Math.PI*2); ctx.fill() }) }
      }
      if (selectedOrg?.name === org.name) {
        ctx.shadowBlur = 0; ctx.strokeStyle = org.color; ctx.lineWidth = 3
        ctx.beginPath(); ctx.arc(ox, oy, org.size + 8, 0, Math.PI*2); ctx.stroke()
      }
      ctx.shadowBlur = 0
      ctx.fillStyle = 'rgba(44,36,32,0.7)'; ctx.font = '9px monospace'; ctx.textAlign = 'center'
      if (org.size > 12) ctx.fillText(org.name.split(' ')[0], ox, oy + org.size + 12)
      ctx.restore()
    })

    ctx.fillStyle = 'rgba(44,36,32,0.4)'; ctx.font = '12px Space Grotesk,sans-serif'; ctx.textAlign = 'left'
    ctx.fillText(cellType === 'animal' ? 'Animal Cell (Eukaryotic)' : 'Plant Cell (Eukaryotic)', 14, 22)

    if (autoRotate) rotRef.current += 0.007
    rafRef.current = requestAnimationFrame(draw)
  }

  const onMouseDown = e => { dragging.current = true; lastX.current = e.clientX }
  const onMouseMove = e => { if (dragging.current) { rotRef.current += (e.clientX - lastX.current) * 0.01; lastX.current = e.clientX } }
  const onMouseUp   = () => { dragging.current = false }

  return (
    <div className="fade-up">
      <div style={{ background:'linear-gradient(135deg,rgba(70,110,190,0.05),rgba(120,100,200,0.03))', border:'1.5px solid var(--border)', borderRadius:'16px', padding:'1.5rem 2rem', marginBottom:'1.5rem' }}>
        <h2 style={{ fontSize:'1.4rem', fontWeight:700, marginBottom:'6px' }}>🔬 Cell Morphology — 3D View</h2>
        <p style={{ color:'var(--muted)', fontSize:'0.9rem' }}>Interactive 3D cell canvas + live Wikipedia reference image. Drag to rotate. Click organelle cards to explore.</p>
      </div>

      {/* Controls */}
      <div style={{ display:'flex', gap:'8px', marginBottom:'1.25rem', flexWrap:'wrap' }}>
        <button className={`btn${cellType==='animal'?' primary':''}`} onClick={() => { setCellType('animal'); setSelectedOrg(null) }}>🐾 Animal Cell</button>
        <button className={`btn${cellType==='plant'?' primary':''}`} onClick={() => { setCellType('plant'); setSelectedOrg(null) }}>🌿 Plant Cell</button>
        <button className="btn" onClick={() => setAutoRotate(a => !a)}>⟳ Rotate: {autoRotate?'ON':'OFF'}</button>
        {!isCompleted('cell', cellType) && <button className="btn" onClick={() => markCompleted('cell', cellType)} style={{ color:'#1a6030', borderColor:'rgba(50,140,70,0.3)', background:'rgba(50,140,70,0.06)' }}>✓ Mark Completed</button>}
      </div>

      {/* Dual view */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0', border:'1.5px solid var(--border)', borderRadius:'14px', overflow:'hidden', marginBottom:'1.5rem' }}>
        {/* Canvas */}
        <div style={{ position:'relative', background:'#ede5da', borderRight:'1px solid var(--border)' }}>
          <div style={{ position:'absolute', top:8, left:10, fontSize:'10px', color:'rgba(60,40,20,0.5)', zIndex:5, fontWeight:600, letterSpacing:'1px' }}>INTERACTIVE 3D MODEL</div>
          <canvas ref={canvasRef} width={420} height={380} style={{ width:'100%', height:'380px', display:'block', cursor:'grab' }}
            onMouseDown={onMouseDown} onMouseMove={onMouseMove} onMouseUp={onMouseUp} onMouseLeave={onMouseUp} />
          {selectedOrg && (
            <div style={{ position:'absolute', top:10, right:10, background:'rgba(250,247,243,0.96)', border:'1.5px solid var(--border2)', borderRadius:'10px', padding:'12px 14px', maxWidth:'180px', backdropFilter:'blur(4px)' }}>
              <h4 style={{ fontSize:'13px', fontWeight:600, color:'var(--accent2)', marginBottom:'5px' }}>{selectedOrg.name}</h4>
              <p style={{ fontSize:'11px', color:'var(--muted)', lineHeight:1.5 }}>{selectedOrg.desc}</p>
            </div>
          )}
          <div style={{ position:'absolute', bottom:8, left:10, fontSize:'10px', color:'rgba(60,40,20,0.4)' }}>Drag to rotate</div>
        </div>

        {/* Wikipedia image */}
        <div style={{ background:'#f2ede6', display:'flex', flexDirection:'column' }}>
          <div style={{ padding:'10px 14px', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <span style={{ fontSize:'10px', color:'rgba(60,40,20,0.5)', fontWeight:600, letterSpacing:'1px' }}>WIKIPEDIA REFERENCE</span>
            <span style={{ fontSize:'10px', color:'var(--accent2)' }}>{wikiImg ? '✓ wikipedia.org' : ''}</span>
          </div>
          <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'16px', minHeight:'320px' }}>
            {wikiLoading && (
              <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'10px' }}>
                <div style={{ width:'32px', height:'32px', border:'3px solid rgba(74,122,170,0.2)', borderTopColor:'#4a7aaa', borderRadius:'50%', animation:'spin 0.9s linear infinite' }}/>
                <span style={{ fontSize:'12px', color:'var(--muted)' }}>Fetching from Wikipedia...</span>
              </div>
            )}
            {!wikiLoading && wikiImg && <img src={wikiImg} alt={`${cellType} cell diagram`} style={{ maxWidth:'100%', maxHeight:'330px', borderRadius:'8px', border:'1px solid var(--border2)', objectFit:'contain' }} />}
            {!wikiLoading && !wikiImg && <div style={{ textAlign:'center', color:'var(--muted)', fontSize:'13px' }}>Image unavailable. <a href={`https://en.wikipedia.org/wiki/${cellType === 'animal' ? 'Animal_cell' : 'Plant_cell'}`} target="_blank" style={{ color:'var(--accent2)' }}>Open on Wikipedia ↗</a></div>}
          </div>
          {wikiCaption && <div style={{ padding:'8px 14px', borderTop:'1px solid var(--border)', fontSize:'11px', color:'var(--muted)' }}>{wikiCaption}</div>}
        </div>
      </div>

      {/* Organelle cards */}
      <div className="section-title">{cellType === 'animal' ? 'Animal' : 'Plant'} Cell Organelles</div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(190px,1fr))', gap:'8px', marginBottom:'1.5rem' }}>
        {organelles.filter(o => o.size > 0).map(org => (
          <div key={org.name} onClick={() => setSelectedOrg(s => s?.name === org.name ? null : org)}
            style={{ background:'var(--card)', border:`1.5px solid ${selectedOrg?.name===org.name ? org.color : 'var(--border)'}`,
              borderRadius:'10px', padding:'12px 14px', cursor:'pointer', transition:'all 0.2s',
              background: selectedOrg?.name===org.name ? `${org.color}08` : 'var(--card)' }}>
            <h4 style={{ fontSize:'13px', fontWeight:600, marginBottom:'3px', color:'var(--text)', display:'flex', alignItems:'center', gap:'7px' }}>
              <span style={{ width:'9px', height:'9px', borderRadius:'50%', background:org.color, display:'inline-block', flexShrink:0 }}/>
              {org.name}
            </h4>
            <p style={{ fontSize:'12px', color:'var(--muted)', lineHeight:1.5 }}>{org.desc.substring(0,65)}...</p>
          </div>
        ))}
      </div>

      {/* Comparison */}
      <div className="section-title">Animal vs Plant Cell — Key Differences</div>
      <div style={{ background:'var(--card)', border:'1.5px solid var(--border)', borderRadius:'12px', overflow:'hidden' }}>
        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead>
            <tr style={{ background:'rgba(100,80,60,0.06)' }}>
              {['Feature','Animal Cell','Plant Cell'].map(h => (
                <th key={h} style={{ padding:'10px 14px', textAlign:'left', fontSize:'12px', fontWeight:600, color:'var(--muted)', borderBottom:'1px solid var(--border)', letterSpacing:'1px', textTransform:'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[['Cell Wall','✗ Absent','✓ Present (cellulose)'],['Chloroplasts','✗ Absent','✓ Present'],['Central Vacuole','✗ Small/none','✓ Large'],['Centrioles','✓ Present','✗ Absent'],['Lysosomes','✓ Common','✗ Rare'],['Shape','Irregular','Rectangular']].map(([f,a,p], i) => (
              <tr key={f} style={{ borderBottom:'1px solid var(--border)' }}>
                <td style={{ padding:'9px 14px', fontSize:'13px', fontWeight:600 }}>{f}</td>
                <td style={{ padding:'9px 14px', fontSize:'13px', color: a.startsWith('✗') ? '#a03030' : a.startsWith('✓') ? '#1a6030' : 'var(--text)', fontWeight: a.startsWith('✗')||a.startsWith('✓') ? 600 : 400 }}>{a}</td>
                <td style={{ padding:'9px 14px', fontSize:'13px', color: p.startsWith('✗') ? '#a03030' : p.startsWith('✓') ? '#1a6030' : 'var(--text)', fontWeight: p.startsWith('✗')||p.startsWith('✓') ? 600 : 400 }}>{p}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
