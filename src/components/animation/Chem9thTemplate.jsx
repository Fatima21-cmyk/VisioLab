import { CHEM_ANIMATIONS } from './chem/registry'

// Dispatcher: renders the topic-specific chemistry animation registered
// for this reactionId. Each animation is a fully self-contained module
// in src/components/animation/chem/ — see registry.js for the mapping.

export default function Chem9thTemplate({ reactionId }) {
  const Animation = CHEM_ANIMATIONS[reactionId]

  if (!Animation) {
    return (
      <div style={{ padding:'2rem', textAlign:'center', background:'var(--card)',
        border:'1.5px solid var(--border)', borderRadius:'14px' }}>
        <div style={{ fontSize:'2rem', marginBottom:'0.5rem' }}>🧪</div>
        <div style={{ color:'var(--muted)', fontSize:'0.9rem' }}>
          Animation for <code>{reactionId}</code> not yet built.
        </div>
      </div>
    )
  }

  return <Animation />
}
