import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export default function Navbar() {
  const navigate  = useNavigate()
  const location  = useLocation()
  const { user, signOut } = useAuth()
  const [showUser, setShowUser] = useState(false)

  return (
    <nav style={{ background:'var(--bg2)', borderBottom:'1px solid var(--border)',
      position:'sticky', top:0, zIndex:100 }}>
      <div style={{ maxWidth:'1100px', margin:'0 auto', display:'flex',
        alignItems:'center', padding:'0 1.5rem', height:'56px', gap:'0' }}>

        {/* Logo */}
        <span
          onClick={() => navigate('/dashboard')}
          style={{ fontSize:'1.05rem', fontWeight:700, color:'var(--text)', marginRight:'1.5rem',
            whiteSpace:'nowrap', letterSpacing:'-0.5px', cursor:'pointer' }}>
          ⚗ PTB Science Lab
        </span>

        {/* Nav links */}
        <div style={{ display:'flex', flex:1, overflow:'auto' }}>
          {[
            { path:'/dashboard', label:'📚 Dashboard' },
          ].map(tab => (
            <button key={tab.path} onClick={() => navigate(tab.path)}
              style={{ display:'flex', alignItems:'center', gap:'7px', padding:'0 1rem', height:'56px',
                background:'none', border:'none', cursor:'pointer', fontFamily:'var(--font)',
                fontSize:'0.85rem', fontWeight:500, whiteSpace:'nowrap',
                color: location.pathname === tab.path ? 'var(--text)' : 'var(--muted)',
                borderBottom: location.pathname === tab.path ? '2px solid var(--accent2)' : '2px solid transparent',
                transition:'all 0.2s' }}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* User menu */}
        {user && (
          <div style={{ position:'relative', flexShrink:0 }}>
            <button onClick={() => setShowUser(!showUser)}
              style={{ display:'flex', alignItems:'center', gap:'8px', padding:'6px 12px',
                background:'var(--card)', border:'1.5px solid var(--border2)', borderRadius:'20px',
                cursor:'pointer', fontFamily:'var(--font)', fontSize:'0.8rem', color:'var(--text)' }}>
              <div style={{ width:'24px', height:'24px', borderRadius:'50%', background:'var(--accent2)',
                display:'flex', alignItems:'center', justifyContent:'center',
                color:'#fff', fontSize:'11px', fontWeight:700 }}>
                {user?.user_metadata?.full_name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U'}
              </div>
              <span style={{ maxWidth:'100px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
                {user?.user_metadata?.full_name || user?.email?.split('@')[0]}
              </span>
            </button>

            {showUser && (
              <div style={{ position:'absolute', right:0, top:'110%', background:'var(--card)',
                border:'1.5px solid var(--border2)', borderRadius:'10px', padding:'0.5rem',
                minWidth:'180px', boxShadow:'0 8px 24px rgba(100,80,60,0.12)', zIndex:200 }}>
                <div style={{ padding:'8px 12px', borderBottom:'1px solid var(--border)', marginBottom:'4px' }}>
                  <div style={{ fontSize:'12px', fontWeight:600, color:'var(--text)' }}>
                    {user?.user_metadata?.full_name || 'Student'}
                  </div>
                  <div style={{ fontSize:'11px', color:'var(--muted)', marginTop:'2px' }}>{user?.email}</div>
                </div>
                <button onClick={() => { signOut(); setShowUser(false) }}
                  style={{ width:'100%', padding:'8px 12px', background:'none', border:'none',
                    cursor:'pointer', fontFamily:'var(--font)', fontSize:'13px',
                    color:'var(--red)', textAlign:'left', borderRadius:'6px' }}
                  onMouseEnter={e => e.target.style.background='rgba(180,50,50,0.06)'}
                  onMouseLeave={e => e.target.style.background='none'}>
                  Sign Out
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
