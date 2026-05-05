import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function AuthPage({ mode: initialMode = 'login' }) {
  const navigate = useNavigate()
  const [mode, setMode] = useState(initialMode)
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [error, setError]       = useState('')
  const [message, setMessage]   = useState('')
  const [loading, setLoading]   = useState(false)
  const { user, loading: authLoading, signIn, signUp } = useAuth()

  // Already logged in — go straight to dashboard
  if (user) { navigate('/dashboard', { replace: true }); return null }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(''); setMessage(''); setLoading(true)
    if (mode === 'login') {
      const { error } = await signIn(email, password)
      if (error) setError(error.message)
      else navigate('/dashboard', { replace: true })
    } else {
      if (!fullName.trim()) { setError('Please enter your full name.'); setLoading(false); return }
      const { error } = await signUp(email, password, fullName)
      if (error) setError(error.message)
      else setMessage('Account created! Check your email to confirm, then log in.')
    }
    setLoading(false)
  }

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', display:'flex', alignItems:'center', justifyContent:'center', padding:'2rem' }}>
      <div style={{ width:'100%', maxWidth:'420px' }}>

        {/* Logo / Title */}
        <div style={{ textAlign:'center', marginBottom:'2rem' }}>
          <div style={{ fontSize:'2.5rem', marginBottom:'0.5rem' }}>⚗️</div>
          <h1 style={{ fontSize:'1.6rem', fontWeight:700, color:'var(--text)' }}>PTB Science Lab</h1>
          <p style={{ color:'var(--muted)', fontSize:'0.9rem', marginTop:'0.4rem' }}>Class 9 Punjab Board · Visual Learning Platform</p>
        </div>

        {/* Card */}
        <div className="card" style={{ padding:'2rem' }}>
          {/* Tabs */}
          <div style={{ display:'flex', marginBottom:'1.5rem', borderBottom:'1px solid var(--border)' }}>
            {['login','signup'].map(m => (
              <button key={m} onClick={() => { setMode(m); setError(''); setMessage('') }}
                style={{ flex:1, padding:'0.6rem', background:'none', border:'none', cursor:'pointer',
                  fontFamily:'var(--font)', fontSize:'0.9rem', fontWeight:600,
                  color: mode===m ? 'var(--text)' : 'var(--muted)',
                  borderBottom: mode===m ? '2px solid var(--accent2)' : '2px solid transparent',
                  transition:'all 0.2s' }}>
                {m === 'login' ? 'Log In' : 'Sign Up'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
            {mode === 'signup' && (
              <div>
                <label style={{ fontSize:'12px', fontWeight:600, color:'var(--muted)', display:'block', marginBottom:'6px', letterSpacing:'1px' }}>FULL NAME</label>
                <input type="text" placeholder="Your full name" value={fullName}
                  onChange={e => setFullName(e.target.value)} required />
              </div>
            )}
            <div>
              <label style={{ fontSize:'12px', fontWeight:600, color:'var(--muted)', display:'block', marginBottom:'6px', letterSpacing:'1px' }}>EMAIL</label>
              <input type="email" placeholder="you@example.com" value={email}
                onChange={e => setEmail(e.target.value)} required />
            </div>
            <div>
              <label style={{ fontSize:'12px', fontWeight:600, color:'var(--muted)', display:'block', marginBottom:'6px', letterSpacing:'1px' }}>PASSWORD</label>
              <input type="password" placeholder="••••••••" value={password}
                onChange={e => setPassword(e.target.value)} required minLength={6} />
            </div>

            {error   && <div style={{ padding:'10px 14px', borderRadius:'8px', background:'rgba(180,50,50,0.08)', border:'1px solid rgba(180,50,50,0.2)', color:'#a03030', fontSize:'13px' }}>{error}</div>}
            {message && <div style={{ padding:'10px 14px', borderRadius:'8px', background:'rgba(50,140,70,0.08)', border:'1px solid rgba(50,140,70,0.2)', color:'#1a6030', fontSize:'13px' }}>{message}</div>}

            <button className="btn primary" type="submit" disabled={loading || authLoading}
              style={{ width:'100%', padding:'11px', fontSize:'0.95rem', marginTop:'0.5rem' }}>
              {loading || authLoading ? 'Please wait...' : mode === 'login' ? 'Log In' : 'Create Account'}
            </button>
          </form>
        </div>

        <p style={{ textAlign:'center', color:'var(--muted)', fontSize:'12px', marginTop:'1.5rem' }}>
          Virtual lab — no physical equipment needed
        </p>
      </div>
    </div>
  )
}
