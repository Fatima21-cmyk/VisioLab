import { getTemplate } from './templates'

// Generic, data-driven animation dispatcher. Topics declare
//   animation: { template: <templateId>, params: {...} }
// and this component looks up the matching template in the registry,
// merges its defaults with the topic-supplied params, and renders the
// underlying component. There is NO per-topic logic anywhere — adding
// a new topic is a pure data change (DB insert or JSON entry).
//
// (File name retained for back-compat with existing imports; the
// component is no longer chemistry-specific.)

export default function Chem9thTemplate({ template, params }) {
  const entry = getTemplate(template)
  if (!entry) return <FallbackUnknown id={template} />

  const Comp = entry.component
  const merged = { ...(entry.defaults || {}), ...(params || {}) }
  return <Comp {...merged} />
}

function FallbackUnknown({ id }) {
  return (
    <div style={{ padding:'2rem', textAlign:'center', background:'var(--card)',
      border:'1.5px solid var(--border)', borderRadius:'14px' }}>
      <div style={{ fontSize:'2rem', marginBottom:'0.5rem' }}>🧪</div>
      <div style={{ color:'var(--muted)', fontSize:'0.9rem' }}>
        Animation template <code>{id || '(none)'}</code> is not registered.
      </div>
    </div>
  )
}
