import { Link } from 'react-router-dom'
import { education, experience, skills, contact } from '../data/resume'
import { useReveal } from '../components/ui'

export default function Resume() {
  useReveal('resume')
  return (
    <div className="page">
      <header className="phead wrap res-head">
        <h1 className="h-lg">My resume</h1>
        <div className="res-actions">
          <a className="btn" href="resume.pdf" download="Khushi-Madan-Resume.pdf">Download PDF <span className="arr">↓</span></a>
          <a className="btn ghost" href="resume.pdf" target="_blank" rel="noreferrer">Open in new tab ↗</a>
        </div>
      </header>

      <section className="wrap" style={{ paddingBottom: 120 }}>
        <div className="res-grid">
          <div>
            <div className="timeline">
              {experience.map((e) => (
                <div key={e.org + e.role} className="tl-item reveal">
                  <div className="d">{e.dates}</div>
                  <div>
                    <h3>{e.org} {e.slug && <Link className="cs-link" to={`/work/${e.slug}`}>Case study →</Link>}</h3>
                    <div className="r">{e.role}{e.place && <span className="muted"> · {e.place}</span>}</div>
                    <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="side">
            <div className="box reveal">
              <h4>Education</h4>
              <div style={{ fontWeight: 600 }}>{education.school}</div>
              <div className="muted" style={{ fontSize: 15 }}>{education.degree}</div>
              <div className="mono muted" style={{ marginTop: 8 }}>{education.dates} · GPA {education.gpa}</div>
              <div style={{ marginTop: 14, fontSize: 14 }} className="muted">{education.coursework.join(' · ')}</div>
            </div>
            {Object.entries(skills).map(([k, v]) => (
              <div className="box reveal" key={k}>
                <h4>{k}</h4>
                <div className="skill-chips">{v.map((s) => <span key={s}>{s}</span>)}</div>
              </div>
            ))}
            <div className="box reveal">
              <h4>Organizations</h4>
              {education.clubs.map((c) => <div key={c} style={{ fontSize: 15, padding: '4px 0' }}>{c}</div>)}
            </div>
            <div className="box reveal">
              <h4>Contact</h4>
              <a href={`mailto:${contact.email}`} style={{ display: 'block' }}>{contact.email}</a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer" style={{ display: 'block', marginTop: 6 }}>LinkedIn ↗</a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
