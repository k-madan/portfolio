import { useState } from 'react'
import { Link } from 'react-router-dom'
import { gallery, getProject } from '../data/projects'
import { Lines, useLightbox, useReveal } from '../components/ui'

const CATS = ['All', 'Web', 'Mobile', 'Systems', 'Graphic']

export default function Designs() {
  const [cat, setCat] = useState('All')
  const open = useLightbox()
  useReveal('designs')
  const items = gallery.filter((g) => cat === 'All' || g.cat === cat)
  return (
    <div className="page">
      <header className="phead wrap">
        <div className="eyebrow">Designs</div>
        <h1 className="h-xl in" style={{ marginTop: 18 }}>
          <Lines lines={['The visual', <span key="s"><span className="serif">archive</span>.</span>]} />
        </h1>
        <p className="lede reveal">Screens, systems and graphics from every project — including my very first Figma file. Click anything to zoom in; use ← → to flip through.</p>
      </header>
      <section className="wrap" style={{ paddingBottom: 120 }}>
        <div className="filters" role="toolbar" aria-label="Filter designs">
          {CATS.map((c) => (
            <button key={c} className={`chip ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)} aria-pressed={cat === c}>
              {c}<sup>{c === 'All' ? gallery.length : gallery.filter((g) => g.cat === c).length}</sup>
            </button>
          ))}
        </div>
        <div className="masonry" key={cat}>
          {items.map((g, i) => {
            const proj = g.project && getProject(g.project)
            return (
              <figure className="mitem" key={g.src + i} style={{ animationDelay: `${i * 0.04}s`, margin: '0 0 18px' }} onClick={() => open(items, i)} data-cursor="Zoom">
                <img src={g.src} alt={g.title} loading="lazy" />
                <figcaption className="cap">
                  <span>{g.title}</span>
                  {proj ? (
                    <Link to={`/work/${proj.slug}`} className="g" onClick={(e) => e.stopPropagation()} data-cursor="Case">Case →</Link>
                  ) : g.href ? (
                    <a href={g.href} target="_blank" rel="noreferrer" className="g" onClick={(e) => e.stopPropagation()}>View ↗</a>
                  ) : <span className="g">{g.cat}</span>}
                </figcaption>
              </figure>
            )
          })}
        </div>
      </section>
    </div>
  )
}
