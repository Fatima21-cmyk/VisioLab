import { useState, useRef, useEffect } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useProgress } from '../../hooks/useProgress'

export default function Photosynthesis() {
  const { user } = useAuth()
  const { markCompleted, isCompleted } = useProgress(user?.id)
  const canvasRef  = useRef(null)
  const tRef       = useRef(0)
  const rafRef     = useRef(null)
  const [running, setRunning]     = useState(false)
  const [stage, setStage]         = useState('both')
  const [light, setLight]         = useState(70)
  const [water, setWater]         = useState(60)
  const [co2, setCo2]             = useState(50)
  const stateRef = useRef({ light:70, water:60, co2:50, stage:'both', running:false })

  useEffect(() => { stateRef.current = { light, water, co2, stage, running } }, [light, water, co2, stage, running])

  useEffect(() => {
    if (running) { draw(); return () => cancelAnimationFrame(rafRef.current) }
    else cancelAnimationFrame(rafRef.current)
  }, [running])

  const draw = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const { light, water, co2, stage } = stateRef.current
    const W = canvas.width, H = canvas.height
    const li = light/100, wi = water/100, ci = co2/100
    const t = tRef.current

    ctx.fillStyle = '#dde8d4'; ctx.fillRect(0,0,W,H)

    // Sun
    if (stage !== 'calvin') {
      const sx=70, sy=55, sr=28
      const sg = ctx.createRadialGradient(sx,sy,3,sx,sy,sr*2.5)
      sg.addColorStop(0,`rgba(220,160,30,${0.88*li})`); sg.addColorStop(1,'transparent')
      ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx,sy,sr*2.5,0,Math.PI*2); ctx.fill()
      ctx.fillStyle = `rgba(220,160,30,${li})`; ctx.beginPath(); ctx.arc(sx,sy,sr,0,Math.PI*2); ctx.fill()
      // rays
      for (let i=0;i<5;i++) {
        const sp = ((t*0.04+i*0.2)%1)
        const ang = (i/5)*Math.PI*0.5 + Math.PI*0.25
        ctx.strokeStyle = `rgba(220,160,30,${(1-sp)*0.5*li})`; ctx.lineWidth = 2
        ctx.beginPath(); ctx.moveTo(sx+Math.cos(ang)*sr, sy+Math.sin(ang)*sr); ctx.lineTo(sx+Math.cos(ang)*(sr+160*sp), sy+Math.sin(ang)*(sr+160*sp)); ctx.stroke()
      }
    }

    // Chloroplast
    const cx=W*0.45, cy=H*0.5, cW=W*0.33, cH=H*0.36
    const cg = ctx.createRadialGradient(cx,cy,8,cx,cy,cW*0.7)
    cg.addColorStop(0,'rgba(20,80,30,0.8)'); cg.addColorStop(1,'rgba(10,40,15,0.9)')
    ctx.fillStyle=cg; ctx.beginPath(); ctx.ellipse(cx,cy,cW,cH,0,0,Math.PI*2); ctx.fill()
    ctx.strokeStyle='rgba(50,130,70,0.7)'; ctx.lineWidth=2; ctx.stroke()
    ctx.fillStyle='rgba(50,130,70,0.7)'; ctx.font='11px monospace'; ctx.textAlign='center'; ctx.fillText('Chloroplast',cx,cy+cH+14)

    // Thylakoid grana
    if (stage !== 'calvin') {
      [[cx-cW*0.3,cy-8],[cx+cW*0.05,cy-12]].forEach(([gx,gy]) => {
        for (let s=0;s<5;s++) {
          const yy=gy-s*7, pulse=1+Math.sin(t*0.08+s*0.5)*0.05*li
          ctx.fillStyle=`rgba(34,197,94,${0.35+li*0.3})`; ctx.strokeStyle='rgba(74,222,128,0.7)'; ctx.lineWidth=1
          ctx.beginPath(); ctx.ellipse(gx,yy,26*pulse,4.5,0,0,Math.PI*2); ctx.fill(); ctx.stroke()
        }
      })
      ctx.fillStyle='rgba(50,130,70,0.5)'; ctx.font='9px monospace'; ctx.fillText('Thylakoid',cx-cW*0.3,cy+28)
    }
    ctx.fillStyle='rgba(40,130,120,0.5)'; ctx.font='9px monospace'; ctx.fillText('Stroma',cx+cW*0.2,cy+12)

    // H2O molecules
    if (wi > 0.15 && stage !== 'calvin') {
      for (let i=0;i<3;i++) {
        const p=((t*0.025+i*0.33)%1), wx=40+p*(cx-cW*0.7-40), wy=cy+cH*0.2+i*12
        ctx.fillStyle=`rgba(60,110,180,${Math.sin(p*Math.PI)*wi*0.8})`; ctx.font='bold 10px monospace'; ctx.textAlign='center'; ctx.fillText('H₂O',wx,wy)
      }
      ctx.fillStyle='rgba(60,110,180,0.6)'; ctx.font='9px monospace'; ctx.textAlign='left'; ctx.fillText('H₂O →',8,cy+cH*0.3)
    }

    // CO2 molecules
    if (ci > 0.15 && stage !== 'light') {
      for (let i=0;i<3;i++) {
        const p=((t*0.02+i*0.33)%1), mx=40+p*(cx-cW*0.55-40), my=cy-cH*0.1-i*12
        ctx.fillStyle=`rgba(100,100,120,${Math.sin(p*Math.PI)*ci*0.8})`; ctx.font='bold 10px monospace'; ctx.textAlign='center'; ctx.fillText('CO₂',mx,my)
      }
      ctx.fillStyle='rgba(100,100,120,0.6)'; ctx.font='9px monospace'; ctx.textAlign='left'; ctx.fillText('CO₂ →',8,cy-cH*0.15)
    }

    // O2 output
    if (stage !== 'calvin') {
      for (let i=0;i<3;i++) {
        const p=((t*0.03+i*0.33)%1), ox=cx+cW*0.4+p*(W-cx-cW*0.4-25), oy=cy-cH*0.4-i*7
        ctx.fillStyle=`rgba(60,110,180,${Math.sin(p*Math.PI)*li*0.8})`; ctx.font='bold 10px monospace'; ctx.textAlign='center'; ctx.fillText('O₂',ox,oy)
      }
      ctx.fillStyle='rgba(60,110,180,0.6)'; ctx.font='9px monospace'; ctx.textAlign='right'; ctx.fillText('→ O₂',W-8,cy-cH*0.5)
    }

    // Glucose output
    if (stage !== 'light') {
      const gp=((t*0.015)%1), gx=cx+cW*0.4+gp*100, gy=cy+cH*0.32
      ctx.fillStyle=`rgba(160,100,20,${Math.sin(gp*Math.PI)*Math.min(li,ci)*0.8})`; ctx.font='bold 10px monospace'; ctx.textAlign='center'; ctx.fillText('C₆H₁₂O₆',gx,gy)
      ctx.fillStyle='rgba(160,100,20,0.6)'; ctx.font='9px monospace'; ctx.textAlign='right'; ctx.fillText('→ Glucose',W-8,cy+cH*0.4)
    }

    // ATP / NADPH
    if (stage !== 'calvin') {
      ['ATP','NADPH'].forEach((mol,mi) => {
        const p=((t*0.02+mi*0.5)%1), mx=cx-cW*0.2+p*cW*0.45, my=cy+mi*18-8
        ctx.fillStyle=`rgba(100,80,180,${Math.sin(p*Math.PI)*li*0.7})`; ctx.font='bold 9px monospace'; ctx.textAlign='center'; ctx.fillText(mol,mx,my)
      })
    }

    // Calvin cycle ring
    if (stage !== 'light') {
      const ccx=cx+cW*0.2, ccy=cy+8, ccr=32
      ctx.strokeStyle=`rgba(40,130,120,${0.4+Math.sin(t*0.05)*0.2})`; ctx.lineWidth=2; ctx.setLineDash([5,3])
      ctx.beginPath(); ctx.arc(ccx,ccy,ccr,0,Math.PI*2); ctx.stroke(); ctx.setLineDash([])
      const ang2=t*0.04; const ax=ccx+Math.cos(ang2)*ccr, ay=ccy+Math.sin(ang2)*ccr
      ctx.fillStyle='rgba(40,130,120,0.8)'; ctx.beginPath(); ctx.arc(ax,ay,4,0,Math.PI*2); ctx.fill()
      ctx.fillStyle='rgba(40,130,120,0.6)'; ctx.font='8px monospace'; ctx.textAlign='center'; ctx.fillText('Calvin',ccx,ccy-2); ctx.fillText('Cycle',ccx,ccy+9)
    }

    if (stage === 'light' || stage === 'both') { ctx.fillStyle='rgba(180,120,20,0.7)'; ctx.font='bold 9px monospace'; ctx.textAlign='center'; ctx.fillText('⚡ LIGHT REACTIONS', cx-cW*0.25, cy-cH+16) }
    if (stage === 'calvin' || stage === 'both') { ctx.fillStyle='rgba(40,130,120,0.7)'; ctx.font='bold 9px monospace'; ctx.textAlign='center'; ctx.fillText('♻ CALVIN CYCLE', cx+cW*0.2, cy+cH-18) }

    tRef.current++
    rafRef.current = requestAnimationFrame(draw)
  }

  const o2Rate = Math.round((light/100) * (water/100) * (co2/100) * 200)

  return (
    <div className="fade-up">
      <div style={{ background:'linear-gradient(135deg,rgba(50,160,90,0.05),rgba(30,170,160,0.03))', border:'1.5px solid var(--border)', borderRadius:'16px', padding:'1.5rem 2rem', marginBottom:'1.5rem' }}>
        <h2 style={{ fontSize:'1.4rem', fontWeight:700, marginBottom:'6px' }}>🌿 Complete Photosynthesis</h2>
        <p style={{ color:'var(--muted)', fontSize:'0.9rem' }}>Animated chloroplast — light reactions + Calvin cycle. Adjust sliders to see limiting factors in action.</p>
      </div>

      {/* Equation */}
      <div style={{ background:'#1c1a18', border:'1px solid #3a3430', borderLeft:'3px solid #3a8050', borderRadius:'10px', padding:'1rem 1.25rem', marginBottom:'1.25rem' }}>
        <div style={{ fontSize:'11px', color:'#9a8a7a', letterSpacing:'1px', marginBottom:'6px' }}>OVERALL EQUATION</div>
        <div style={{ fontFamily:'var(--mono)', fontSize:'0.88rem', color:'#3a8050', fontWeight:600 }}>6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ + 6O₂</div>
      </div>

      {/* Canvas */}
      <div style={{ border:'1.5px solid var(--border)', borderRadius:'14px', overflow:'hidden', marginBottom:'1.25rem' }}>
        <div style={{ background:'var(--card)', borderBottom:'1px solid var(--border)', padding:'0.9rem 1.25rem', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'8px' }}>
          <h3 style={{ fontSize:'0.9rem', fontWeight:600 }}>☀️ Chloroplast Animation</h3>
          <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
            <button className="btn primary" onClick={() => setRunning(true)}  style={{ fontSize:'0.8rem', padding:'6px 14px' }}>▶ Animate</button>
            <button className="btn" onClick={() => setRunning(false)} style={{ fontSize:'0.8rem', padding:'6px 14px' }}>⏸ Pause</button>
            <button className="btn" onClick={() => setStage('light')}   style={{ fontSize:'0.8rem', padding:'6px 14px', color: stage==='light' ?'var(--accent2)':'var(--muted)', borderColor: stage==='light'?'var(--accent2)':'var(--border2)' }}>Light Reactions</button>
            <button className="btn" onClick={() => setStage('calvin')}  style={{ fontSize:'0.8rem', padding:'6px 14px', color: stage==='calvin'?'var(--accent2)':'var(--muted)', borderColor: stage==='calvin'?'var(--accent2)':'var(--border2)' }}>Calvin Cycle</button>
            <button className="btn" onClick={() => setStage('both')}    style={{ fontSize:'0.8rem', padding:'6px 14px' }}>Both</button>
          </div>
        </div>
        <canvas ref={canvasRef} width={780} height={340} style={{ width:'100%', height:'auto', display:'block', background:'#dde8d4' }} />
        {/* Sliders */}
        <div style={{ display:'flex', gap:'1rem', padding:'1rem 1.25rem', flexWrap:'wrap', borderTop:'1px solid var(--border)', background:'var(--card)' }}>
          {[['☀️ Light', light, setLight],['💧 Water', water, setWater],['🌬️ CO₂', co2, setCo2]].map(([lbl, val, setter]) => (
            <div key={lbl} style={{ display:'flex', alignItems:'center', gap:'10px', flex:1, minWidth:'160px' }}>
              <label style={{ fontSize:'12px', color:'var(--muted)', whiteSpace:'nowrap' }}>{lbl}</label>
              <input type="range" min="0" max="100" value={val} onChange={e => setter(+e.target.value)}
                style={{ flex:1, WebkitAppearance:'none', height:'4px', borderRadius:'4px', background:`linear-gradient(to right, var(--accent2) ${val}%, var(--border2) ${val}%)`, outline:'none', border:'none', padding:0, cursor:'pointer' }} />
              <span style={{ fontSize:'12px', fontFamily:'var(--mono)', color:'var(--accent2)', minWidth:'34px', textAlign:'right' }}>{val}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* O2 rate + complete */}
      <div style={{ display:'flex', gap:'12px', marginBottom:'1.5rem', flexWrap:'wrap', alignItems:'center' }}>
        <div style={{ background:'var(--card)', border:'1.5px solid var(--border)', borderRadius:'10px', padding:'10px 16px', display:'flex', gap:'12px', alignItems:'center' }}>
          <span style={{ fontSize:'13px', color:'var(--muted)' }}>Simulated O₂ rate:</span>
          <span style={{ fontSize:'1.1rem', fontWeight:700, color:o2Rate>100?'#1a6030':o2Rate>50?'#a07030':'#a03030', fontFamily:'var(--mono)' }}>{o2Rate} units/min</span>
        </div>
        {!isCompleted('photo') && <button className="btn" onClick={() => markCompleted('photo')} style={{ color:'#1a6030', borderColor:'rgba(50,140,70,0.3)', background:'rgba(50,140,70,0.06)' }}>✓ Mark Completed</button>}
      </div>

      {/* Two-column steps */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px' }}>
        <div>
          <div className="section-title">Stage 1 — Light Reactions (Thylakoid)</div>
          <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
            {[['01','#b87020','Light Absorption','Photosystem II absorbs 680 nm (red) + 430 nm (blue) photons.'],['02','#2c60a0','Water Photolysis','H₂O → 2H⁺ + 2e⁻ + ½O₂. The O₂ we breathe comes from here.'],['03','#1a6030','Electron Transport','Electrons flow through ETC, creating proton gradient → ATP.'],['04','#5040a0','ATP + NADPH Made','ATP synthase produces ATP. PS I reduces NADP⁺ → NADPH.']].map(([n,c,t,b]) => (
              <div key={n} style={{ background:'var(--card)', border:'1.5px solid var(--border)', borderRadius:'10px', padding:'10px 12px', display:'flex', gap:'10px', alignItems:'flex-start' }}>
                <div style={{ minWidth:'30px', height:'30px', borderRadius:'7px', background:`${c}18`, color:c, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'12px', fontWeight:700, flexShrink:0 }}>{n}</div>
                <div><div style={{ fontWeight:600, fontSize:'0.85rem', marginBottom:'2px' }}>{t}</div><div style={{ fontSize:'0.8rem', color:'var(--muted)', lineHeight:1.5 }}>{b}</div></div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="section-title">Stage 2 — Calvin Cycle (Stroma)</div>
          <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
            {[['05','#206a60','Carbon Fixation','CO₂ + RuBP → 2× 3-PGA. RuBisCO enzyme catalyses this step.'],['06','#c06820','Reduction','3-PGA → G3P using ATP + NADPH from light reactions.'],['07','#a03030','RuBP Regeneration','5/6 G3P regenerate RuBP using ATP. Cycle continues.'],['08','#1a6030','Glucose Synthesis','1/6 G3P exits → used to make glucose (C₆H₁₂O₆).']].map(([n,c,t,b]) => (
              <div key={n} style={{ background:'var(--card)', border:'1.5px solid var(--border)', borderRadius:'10px', padding:'10px 12px', display:'flex', gap:'10px', alignItems:'flex-start' }}>
                <div style={{ minWidth:'30px', height:'30px', borderRadius:'7px', background:`${c}18`, color:c, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'12px', fontWeight:700, flexShrink:0 }}>{n}</div>
                <div><div style={{ fontWeight:600, fontSize:'0.85rem', marginBottom:'2px' }}>{t}</div><div style={{ fontSize:'0.8rem', color:'var(--muted)', lineHeight:1.5 }}>{b}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
