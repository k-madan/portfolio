import { Link } from 'react-router-dom'
import { Device } from './effects'

/* A project card: the device plays its walkthrough on hover, and the
   card lights up in place when it scrolls into view (no sliding). */
export default function ProjectCard({ p, i = 0 }) {
  return (
    <Link to={`/work/${p.slug}`} className="wcard reveal light" style={{ '--accent': p.accent, '--tint': p.tint, '--i': i % 2 }} data-cursor="Read case">
      <div className={`m${p.device ? ' has-dev' : ''}`}>
        {p.status && <span className="badge-live"><span className="dot" style={p.status === 'In progress' ? { background: '#f2a20c' } : null} />{p.status}</span>}
        {p.device ? <Device d={p.device} alt={`${p.title} preview`} hover="a" /> : p.cover
          ? <img src={p.cover} alt={`${p.title} preview`} loading="lazy" />
          : <div className="ph">{p.title}<small>Redesign in progress</small></div>}
      </div>
      <div className="info">
        <div>
          <h3>{p.title}</h3>
          <p>{p.blurb}</p>
        </div>
        <span className="mono muted" style={{ whiteSpace: 'nowrap' }}>{p.year}</span>
      </div>
    </Link>
  )
}
