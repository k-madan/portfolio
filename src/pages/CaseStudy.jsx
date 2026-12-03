import { createPortal } from 'react-dom'
import { Device } from '../components/effects'
import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { projects, getProject } from '../data/projects'
import { useCopy, useLightbox, useReveal } from '../components/ui'

/*  Skimmable case study:
    Hero + final preview → TL;DR → quick numbers → 01 Problem (intro: product, role,
    audience, constraints) → 02 How I solved it (research, before/after, steps)
    → 03 Result (gallery, live prototype, outcomes) → Takeaways → Next  */

const src = (g) => (typeof g === 'string' ? g : g.src)
const SrcLink = ({ l }) => <a className="src-link" href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>

/* An image box: opens its source (Figma, prototype, live site) when it has a link,
   otherwise zooms in the lightbox */
function Pic({ s, alt, link, onZoom, className = '', children }) {
  if (link) return (
    <a className={`pic ${className}`} href={link.href} target="_blank" rel="noreferrer" data-cursor="Open">
      {children}<img src={s} alt={alt} loading="lazy" /><span className="pic-go">{link.label} ↗</span>
    </a>
  )
  return <div className={`pic ${className}`} onClick={onZoom} data-cursor="Zoom">{children}<img src={s} alt={alt} loading="lazy" /></div>
}

function Shot({ item, all, title, className = '' }) {
  const open = useLightbox()
  const s = src(item)
  const cap = typeof item === 'string' ? null : item.caption
  const link = typeof item === 'object' ? item.link : null
  return (
    <figure className={`shot-fig ${className}`}>
      <Pic className="shot" s={s} alt={cap || title} link={link} onZoom={() => open(all, Math.max(0, all.findIndex((a) => a.src === s)))} />
      {cap && <figcaption>{cap}</figcaption>}
    </figure>
  )
}

/* Before/after: a drag slider when the two images line up, side by side otherwise */
function Compare({ it }) {
  const open = useLightbox()
  const [pos, setPos] = useState(50)
  const box = useRef()
  const drag = useRef(false)
  const set = (x) => {
    const r = box.current.getBoundingClientRect()
    setPos(Math.max(0, Math.min(100, ((x - r.left) / r.width) * 100)))
  }
  if (!it.slider) {
    return (
      <figure className="compare-pair reveal">
        {[['before', it.before, it.beforeLabel, it.beforeLink], null, ['after', it.after, it.afterLabel, it.afterLink]].map((x, i) => x ? (
          <div className="src-col" key={x[0]}>
            <Pic s={x[1]} alt={x[2]} link={x[3]} onZoom={() => open([{ src: it.before, title: it.beforeLabel }, { src: it.after, title: it.afterLabel }], x[0] === 'before' ? 0 : 1)}>
              <span className={`tag-label ${x[0] === 'after' ? 'on' : ''}`}>{x[2]}</span>
            </Pic>
          </div>
        ) : <span className="compare-arrow" aria-hidden key="arr">→</span>)}
        <figcaption>{it.note}</figcaption>
      </figure>
    )
  }
  return (
    <figure className="compare reveal">
      <div
        className="compare-box" ref={box} data-cursor="Drag"
        onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); set(e.clientX) }}
        onPointerMove={(e) => drag.current && set(e.clientX)}
        onPointerUp={() => { drag.current = false }}
        role="slider" aria-label="Compare before and after" aria-valuenow={Math.round(pos)} tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 5)); if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 5)) }}
      >
        <img src={it.after} alt={it.afterLabel} draggable="false" />
        <div className="compare-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img src={it.before} alt={it.beforeLabel} draggable="false" />
        </div>
        <div className="compare-handle" style={{ left: `${pos}%` }}><span>⟷</span></div>
        <span className="tag-label" style={{ left: 14 }}>{it.beforeLabel}</span>
        <span className="tag-label on" style={{ right: 14 }}>{it.afterLabel}</span>
      </div>
      <figcaption>{it.note}</figcaption>
    </figure>
  )
}

/* Research methods: why we chose it, what we found, what it changed */
function Research({ items, title }) {
  const open = useLightbox()
  const withImg = items.filter((m) => m.img)
  const list = withImg.map((m) => ({ src: m.img, title: `${title} — ${m.method}` }))
  if (!withImg.length) return (
    <div className="insights">
      {items.map((m, i) => (
        <div className="insight reveal" key={m.method} style={{ transitionDelay: `${i * 0.06}s` }}>
          <span className="mono">{m.method}</span>
          <p className="found">{m.found}</p>
          <p className="then"><b>So →</b> {m.next}</p>
        </div>
      ))}
    </div>
  )
  return (
    <div className="rsx">
      {items.map((m, i) => (
        <div className={`rsx-row reveal ${i % 2 ? 'rev' : ''} ${m.img ? '' : 'no-img'}`} key={m.method}>
          <div className="rsx-txt">
            <span className="mono" style={{ color: 'var(--accent)' }}>Method {String(i + 1).padStart(2, '0')}</span>
            <h4>{m.method}</h4>
            {m.why && <p><b>Why</b>{m.why}</p>}
            <p><b>Found</b>{m.found}</p>
            <p><b>So</b>{m.next}</p>
          </div>
          {m.img && <Pic className="rsx-img" s={m.img} alt={m.method} link={m.link} onZoom={() => open(list, list.findIndex((x) => x.src === m.img))} />}
        </div>
      ))}
    </div>
  )
}

/* Lo-fi → mid-fi → hi-fi for one screen, with what changed each round */
function Rounds({ rounds, title }) {
  const open = useLightbox()
  return rounds.map((r) => {
    const list = r.stages.map((st) => ({ src: st.img, title: `${title} — ${r.screen}, ${st.label}` }))
    return (
      <div className="round reveal" key={r.screen}>
        <h4 className="round-h">{r.screen}</h4>
        <div className="round-row" style={{ '--n': r.stages.length }}>
          {r.stages.map((st, i) => (
            <figure className="stage" key={st.label}>
              <Pic s={st.img} alt={`${r.screen}, ${st.label}`} link={st.link} onZoom={() => open(list, i)}>
                <span className={`tag-label ${i === r.stages.length - 1 ? 'on' : ''}`}>{st.label}</span>
              </Pic>
              <ul>{st.notes.map((n) => <li key={n}>{n}</li>)}</ul>
            </figure>
          ))}
        </div>
      </div>
    )
  })
}

/* Usability testing or client feedback, and what we changed */
function Testing({ t, all }) {
  const open = useLightbox()
  const cols = [['Worked', t.worked], ['What we heard', t.heard], ['What we changed', t.changed]].filter((c) => c[1]?.length)
  return (
    <div className={`testing reveal ${t.img ? 'has-img' : ''}`}>
      <div>
        {t.intro && <p className="testing-intro">{t.intro}</p>}
        <div className="testing-cols" style={{ '--n': cols.length }}>
          {cols.map(([k, v], i) => (
            <div key={k} className={i === cols.length - 1 ? 'chg' : ''}>
              <span className="mono">{k}</span>
              <ul>{v.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
        {t.quotes?.length > 0 && <div className="quotes">{t.quotes.map((q) => <blockquote key={q}>{q}</blockquote>)}</div>}
      </div>
      {t.img && <Pic className="testing-img" s={t.img} alt={t.title} link={t.link} onZoom={() => open([{ src: t.img, title: t.title }], 0)} />}
    </div>
  )
}

/* Row of phone screens, each captioned with the feature it shows */
function Screens({ items, title }) {
  const open = useLightbox()
  const list = items.map((x) => ({ src: x.src, title: `${title} — ${x.caption}` }))
  return (
    <div className="screens reveal">
      {items.map((x, i) => (
        <figure key={x.src} onClick={() => open(list, i)} data-cursor="Zoom">
          <div className="scr"><img src={x.src} alt={x.caption} loading="lazy" /></div>
          <figcaption><span className="mono">{String(i + 1).padStart(2, '0')}</span>{x.caption}</figcaption>
        </figure>
      ))}
    </div>
  )
}

/* Live site in a browser frame, scrollable in place */
function LiveSite({ e }) {
  return (
    <figure className="live-site reveal">
      <div className="ls-bar">
        <span className="ls-dots"><i /><i /><i /></span>
        <span className="ls-url">{e.url}</span>
        <a href={e.src} target="_blank" rel="noreferrer" className="ls-open">Open ↗</a>
      </div>
      <iframe src={e.src} title={e.url} loading="lazy" />
      {e.caption && <figcaption>{e.caption}</figcaption>}
    </figure>
  )
}

/* Click-to-load prototype embed (keeps the page fast) */
function Prototype({ p }) {
  const [on, setOn] = useState(false)
  const proto = p.prototype
  return (
    <div className={`proto reveal ${proto.phone ? 'phone' : ''}`}>
      {on ? (
        <iframe src={proto.src} title={proto.label} allowFullScreen loading="lazy" allow="microphone; autoplay" />
      ) : (
        <button className="proto-start" onClick={() => setOn(true)} data-cursor="Play">
          <span className="proto-play">▶</span>
          <span className="h-md">Try the prototype here</span>
          <span className="muted">{proto.label} · loads in this page</span>
        </button>
      )}
    </div>
  )
}

export default function CaseStudy() {
  const { slug } = useParams()
  const p = getProject(slug)
  const copy = useCopy()
  const [active, setActive] = useState('overview')
  const [railOn, setRailOn] = useState(false)
  const [tone, setTone] = useState('')
  const rail = useRef()
  const bar = useRef()
  useReveal(slug)

  // Follows the uxfol.io case study template:
  // overview → research → design process → final design → impact (learnings hidden for now)
  const toc = p ? [
    { id: 'overview', label: 'Overview' },
    p.discovery?.length && { id: 'research', label: 'Research' },
    { id: 'process', label: 'Design process', subs: [
      p.rounds?.length && ['process-rounds', 'Iterations'],
      p.testing && ['process-testing', p.testing.title.split(' ')[0] === 'Client' ? 'Feedback' : 'Testing'],
      p.iteration && ['process-compare', 'Before → after'],
      p.process?.length && ['process-decisions', 'Key decisions'],
    ].filter(Boolean) },
    { id: 'result', label: 'Final design', subs: [p.prototype && ['result-proto', 'Prototype']].filter(Boolean) },
    p.impact?.length && { id: 'impact', label: 'Impact' },
  ].filter(Boolean) : []
  const sections = toc.map((t) => [t.id, t.label])
  const tocIds = toc.flatMap((t) => [t.id, ...(t.subs || []).map((x) => x[0])])

  useEffect(() => {
    if (!p) return
    const on = () => {
      const h = document.documentElement
      if (bar.current) bar.current.style.width = `${(h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100}%`
      let cur = sections[0]?.[0]
      for (const id of tocIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < innerHeight * 0.4) cur = id
      }
      setActive(cur)
      const first = document.getElementById('overview'), last = document.getElementById(toc[toc.length - 1]?.id)
      // Match the rail's colors to whatever background sits behind it
      const r = rail.current?.getBoundingClientRect()
      if (r) {
        const under = document.elementsFromPoint(r.left + r.width / 2, innerHeight / 2).find((el) => !rail.current.contains(el))
        let el = under, bg = ''
        while (el && el !== document.documentElement) { const c = getComputedStyle(el).backgroundColor; if (c && !/rgba\(.*,\s*0\)|transparent/.test(c)) { bg = c; break } el = el.parentElement }
        const m = bg.match(/\d+(\.\d+)?/g)
        const lum = m ? (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255 : 1
        setTone(lum < 0.45 ? 'tone-dark' : '')
      }
      setRailOn(!!first && first.getBoundingClientRect().top < innerHeight * 0.7 && last.getBoundingClientRect().bottom > innerHeight * 0.35)
    }
    on(); addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [slug]) // eslint-disable-line

  if (!p) return <Navigate to="/work" replace />
  const all = []
  const add = (s, title) => { if (s && !all.some((a) => a.src === s)) all.push({ src: s, title }) }
  add(p.cover, `${p.title} — final design`)
  p.process?.forEach((s) => add(s.img, s.caption || s.title))
  p.final?.gallery.forEach((g) => add(src(g), g.caption || p.title))
  const live = p.links[0]
  const shown = new Set([src(p.cover), p.iteration?.before, p.iteration?.after].filter(Boolean))
  const stepImg = (s) => { if (!s.img || shown.has(s.img)) return null; shown.add(s.img); return s.img }
  const steps = p.process?.map((s) => ({ ...s, img: stepImg(s) })) || []
  const gallery = p.final.gallery.filter((g) => !shown.has(src(g)))
  const n = (id) => String(toc.findIndex((t) => t.id === id) + 1).padStart(2, '0')
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="page cs" style={{ '--accent': p.accent, '--tint': p.tint }}>
      <div className="progress" ref={bar} />

      {/* Hero */}
      <header className="cs-hero wrap">
        <Link to="/work" className="back">← All case studies</Link>
        <div className="eyebrow">{p.client} · {p.year}</div>
        <h1 className="cs-title">{p.title}</h1>
        <p className="cs-lede">{p.blurb}</p>
      </header>

      {/* Final design, up front */}
      <section className="wrap">
        <div className={`cs-cover reveal${p.device ? ' has-dev' : ''}`}>
          {p.device
            ? <div className="dev-box"><Device d={p.device} alt={`${p.title} — final design`} hover=".cs-cover" /></div>
            : <Shot item={p.cover} all={all} title={`${p.title} — final design`} className="cover-shot" />}
          <div className="cover-bar">
            <span />
            <a href={live.href} target="_blank" rel="noreferrer" className="btn" style={{ background: p.accent, color: '#fff' }}>{live.label} <span className="arr">↗</span></a>
          </div>
        </div>
      </section>

      {/* TL;DR */}
      <section className="wrap tldr reveal" aria-label="Summary">
        {['Problem', 'Solution', 'Result'].map((k, i) => (
          <div key={k} className="tldr-item">
            <span className="tldr-k">{String(i + 1).padStart(2, '0')} · {k}</span>
            <p>{p.tldr[i]}</p>
          </div>
        ))}
      </section>

      {/* Quick numbers */}

      <nav className="cs-bar" aria-label="Case study sections">
        <div className="cs-bar-in">
          {sections.map(([id, l]) => <button key={id} className={active === id || active.startsWith(id + '-') ? 'on' : ''} onClick={() => go(id)}>{l}</button>)}
        </div>
      </nav>

      {createPortal(<nav ref={rail} className={`cs-rail ${railOn ? 'show' : ''} ${tone}`} aria-label="On this page" style={{ '--accent': p.accent }}>
        <span className="cs-rail-h mono">On this page</span>
        <ul>
          {toc.map((t) => (
            <li key={t.id}>
              <button className={`lv1 ${active === t.id ? 'on' : ''} ${active.startsWith(t.id + '-') ? 'within' : ''}`} onClick={() => go(t.id)}>{t.label}</button>
              {t.subs?.length > 0 && (
                <ul>{t.subs.map(([id, l]) => <li key={id}><button className={`lv2 ${active === id ? 'on' : ''}`} onClick={() => go(id)}>{l}</button></li>)}</ul>
              )}
            </li>
          ))}
        </ul>
      </nav>, document.body)}

      {/* Overview */}
      <section className="cs-block wrap" id="overview">
        <div className="big-label reveal"><span>{n('overview')}</span>Overview</div>
        <div className="intro reveal">
          <p className="intro-body">{p.overview}</p>
          <dl className="intro-facts">
            <div><dt>My role</dt><dd>{p.role}<ul>{p.did.map((d) => <li key={d}>{d}</li>)}</ul></dd></div>
            <div><dt>Team · Timeline</dt><dd>{p.team}<br />{p.timeline}</dd></div>
            <div><dt>Audience</dt><dd>{p.audience}</dd></div>
            <div><dt>Constraints</dt><dd>{p.constraints}</dd></div>
            <div><dt>Tools</dt><dd>{p.tools.join(', ')}</dd></div>
          </dl>
        </div>
        <div className="challenge reveal"><span className="mono">The challenge</span><blockquote className="mega">{p.problem}</blockquote></div>
      </section>

      {/* Research */}
      {p.discovery?.length > 0 && (
        <section className="cs-block wrap" id="research">
          <div className="big-label reveal"><span>{n('research')}</span>Research</div>
          <Research items={p.discovery} title={p.title} />
        </section>
      )}

      {/* Design process */}
      <section className="cs-block wrap" id="process">
        <div className="big-label reveal"><span>{n('process')}</span>Design process</div>
        {p.rounds?.length > 0 && (
          <>
            <h3 className="sub reveal" id="process-rounds">Lo-fi to hi-fi</h3>
            <Rounds rounds={p.rounds} title={p.title} />
          </>
        )}
        {p.testing && (
          <>
            <h3 className="sub reveal" id="process-testing">{p.testing.title}</h3>
            <Testing t={p.testing} />
          </>
        )}
        {p.iteration && (
          <>
            <h3 className="sub reveal" id="process-compare">Before → after</h3>
            <Compare it={p.iteration} />
          </>
        )}
        {steps.length > 0 && <h3 className="sub reveal" id="process-decisions" style={{ marginTop: 70 }}>Key decisions</h3>}
        {steps.map((s, i) => (
          <div className={`pstep reveal ${s.img ? 'has-img' : ''} ${i % 2 ? 'rev' : ''}`} key={s.title}>
            <div className="pstep-txt">
              <span className="mono" style={{ color: 'var(--accent)' }}>Decision {String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
            {s.img && <Shot item={{ src: s.img, link: s.link }} all={all} title={s.title} />}
          </div>
        ))}
      </section>

      {/* Final design */}
      <section className="cs-block result-block" id="result">
        <div className="wrap">
          <div className="big-label reveal"><span>{n('result')}</span>Final design</div>
          <p className="result-lede reveal">{p.final.text}</p>
          {p.style?.colors && (
            <div className="style-strip in-final reveal">
              <div>
                <span className="mono muted">Type</span>
                <div className="style-font">{p.style.fonts}</div>
                {p.style.scale?.length > 0 && <div className="mono muted" style={{ marginTop: 6 }}>{p.style.scale.map(([n, s]) => `${n} ${s}`).join(' · ')}</div>}
              </div>
              <div className="swatches">
                {p.style.colors.map((c) => <button key={c} className="swatch" onClick={() => copy(c, 'Copied')} data-cursor="Copy"><i style={{ background: c }} /><span>{c}</span></button>)}
              </div>
            </div>
          )}
          {p.final.screens && <Screens items={p.final.screens} title={p.title} />}
          {p.final.embed && <LiveSite e={p.final.embed} />}
          {gallery.length > 0 && <div className="gal reveal">{gallery.map((g) => <Shot key={src(g)} item={g} all={all} title={p.title} />)}</div>}
          {p.prototype && <div id="result-proto"><Prototype p={p} /></div>}
          <div className="result-links reveal">
            {p.links.map((l, i) => <a key={l.href} className={`btn ${i ? 'ghost' : ''}`} href={l.href} target="_blank" rel="noreferrer" style={i ? null : { background: p.accent, color: '#fff' }}>{l.label} <span className="arr">↗</span></a>)}
          </div>
        </div>
      </section>

      {/* Impact */}
      {p.impact?.length > 0 && (
        <section className="cs-block wrap" id="impact">
          <div className="big-label reveal"><span>{n('impact')}</span>Impact</div>
          <ul className="impact">{p.impact.map((x) => <li className="reveal" key={x}>{x}</li>)}</ul>
        </section>
      )}


      <MoreCases current={p} />
    </div>
  )
}

// After Impact: the page turns dark and the other case studies sit in a fold carousel.
// The centre card faces you; the ones beside it fold away like doors. Drag, swipe,
// scroll sideways or use the arrows; click a side card to bring it to the centre.
const STRIPS = 14
function MoreCases({ current }) {
  const sec = useRef(), stage = useRef()
  const navigate = useNavigate()
  const i0 = projects.indexOf(current)
  const others = [...projects.slice(i0 + 1), ...projects.slice(0, i0)]
  const n = others.length
  const pos = useRef(0), target = useRef(0), raf = useRef(0)
  const [center, setCenter] = useState(0)

  const wrapD = (d) => { const h = n / 2; return ((((d + h) % n) + n) % n) - h }
  // The strip of cards lies on a surface that is flat in the middle and curves in toward
  // you at the sides. Each card is cut into thin vertical strips placed along that curve,
  // so a card bends as it slides out to the edge.
  const paint = () => {
    const cards = stage.current.children
    if (!cards.length) return
    const W = cards[0].offsetWidth, gap = W * 0.06, pitch = W + gap
    const flat = W * 0.56, k = 1 / (W * 0.28), maxA = 1.22
    const ang = (u) => Math.min(maxA, Math.max(0, u - flat) * k)
    // walk the curve outward from the centre: x/z at arc length u (same on both sides, mirrored)
    const at = (u) => {
      const a = Math.abs(u), step = 6
      let x = 0, z = 0
      for (let t = 0; t < a; t += step) { const h = Math.min(step, a - t), th = ang(t + h / 2); x += Math.cos(th) * h; z += Math.sin(th) * h }
      return { x: Math.sign(u) * x, z, th: Math.sign(u) * ang(a) }
    }
    for (let i = 0; i < cards.length; i++) {
      const d = wrapD(i - pos.current), card = cards[i]
      const strips = card.children, N = strips.length
      const fade = Math.max(0, Math.min(1, (1.75 - Math.abs(d)) * 2))
      card.style.opacity = String(fade)
      card.style.visibility = fade > 0 ? 'visible' : 'hidden'
      card.style.zIndex = String(100 - Math.round(Math.abs(d) * 10))
      card.style.setProperty('--fold', Math.min(1, Math.max(0, Math.abs(d) - 0.35)).toFixed(3))
      if (!fade) continue
      // the card box stays put while its strips move, so steer its shadow to where the strips are
      const c = at(d * pitch)
      card.style.setProperty('--cx', `${c.x.toFixed(1)}px`)
      card.style.setProperty('--cz', `${c.z.toFixed(1)}px`)
      card.style.setProperty('--cth', `${(-c.th * 180 / Math.PI).toFixed(1)}deg`)
      for (let k2 = 0; k2 < N; k2++) {
        const u = d * pitch + ((k2 + 0.5) / N - 0.5) * W
        const p = at(u)
        strips[k2].style.transform = `translate3d(${(p.x - ((k2 + 0.5) / N - 0.5) * W).toFixed(2)}px,0,${p.z.toFixed(2)}px) rotateY(${(-p.th * 180 / Math.PI).toFixed(2)}deg)`
      }
    }
    const kk = ((Math.round(pos.current) % n) + n) % n
    setCenter((c) => (c === kk ? c : kk))
  }
  const run = () => {
    if (raf.current) return
    const step = () => {
      pos.current += (target.current - pos.current) * 0.12
      if (Math.abs(target.current - pos.current) < 0.001) pos.current = target.current
      paint()
      raf.current = pos.current === target.current ? 0 : requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }
  const go = (dir) => { target.current = Math.round(target.current) + dir; run() }

  useEffect(() => {
    pos.current = target.current = 0; paint()
    const el = sec.current
    el.classList.remove('up')
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('up'); io.disconnect() } }, { threshold: 0.25 })
    io.observe(el)
    const st = stage.current
    let drag = null, wheelT = 0
    const down = (e) => { drag = { card: e.target.closest('.mc-card'), x: e.clientX, p: pos.current, moved: 0, W: st.children[0].offsetWidth * 0.78 }; st.setPointerCapture(e.pointerId) }
    const move = (e) => {
      if (!drag) return
      const dx = e.clientX - drag.x; drag.moved = Math.max(drag.moved, Math.abs(dx))
      pos.current = target.current = drag.p - dx / drag.W; cancelAnimationFrame(raf.current); raf.current = 0; paint()
    }
    const up = (e) => {
      if (!drag) return
      // the stage captures the pointer, so the browser sends the click to the stage, not the card: open the card here
      if (e.type === 'pointerup' && drag.moved <= 6 && drag.card) { const slug = drag.card.dataset.slug; drag = null; navigate(`/work/${slug}`); return }
      st.dataset.moved = drag.moved > 6 ? '1' : ''; target.current = Math.round(pos.current); drag = null; run() }
    const wheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      target.current += e.deltaX / 260
      clearTimeout(wheelT); wheelT = setTimeout(() => { target.current = Math.round(target.current); run() }, 140)
      run()
    }
    st.addEventListener('pointerdown', down); st.addEventListener('pointermove', move)
    st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up)
    st.addEventListener('wheel', wheel, { passive: false })
    addEventListener('resize', paint)
    return () => {
      io.disconnect(); cancelAnimationFrame(raf.current); raf.current = 0; clearTimeout(wheelT)
      st.removeEventListener('pointerdown', down); st.removeEventListener('pointermove', move)
      st.removeEventListener('pointerup', up); st.removeEventListener('pointercancel', up)
      st.removeEventListener('wheel', wheel); removeEventListener('resize', paint)
    }
  }, [current])

  // pointer clicks are handled on the stage; this covers Enter on a focused card
  const pick = (e, slug) => { e.preventDefault(); if (e.detail === 0) navigate(`/work/${slug}`) }

  return (
    <section className="more-cases" ref={sec} aria-label="More case studies">
      <div className="wrap mc-head">
        <h2>More case <span className="serif">studies</span></h2>
        <div className="mc-arrows">
          <button onClick={() => go(-1)} aria-label="Previous case study">←</button>
          <button onClick={() => go(1)} aria-label="Next case study">→</button>
        </div>
      </div>
      <div className="wrap"><div className="mc-screen">
      <div className="mc-stage" ref={stage} onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }}>
        {others.map((o, k) => (
          <a key={o.slug} href={`#/work/${o.slug}`} className={`mc-card${k === center ? ' on' : ''}`} onClick={(e) => pick(e, o.slug)} data-slug={o.slug}
            style={{ '--accent': o.accent, '--tint': o.tint }} data-cursor="Read" draggable="false"
            aria-label={`${o.title} case study`}>
            {Array.from({ length: STRIPS }, (_, si) => (
              <span className="mc-strip" key={si} style={{ '--si': si }} aria-hidden={si ? 'true' : undefined}>
                <span className="mc-face">
                  <span className="mc-img">
                    {(o.thumb || o.cover)
                      ? <img src={o.thumb || o.cover} alt="" loading="lazy" draggable="false" onLoad={(e) => { const im = e.currentTarget; if (im.naturalHeight > im.naturalWidth) im.dataset.tall = '1' }} />
                      : <span className="mc-ph" />}
                        </span>
                  <span className="mc-body">
                    <b>{o.title}</b>
                    <small>{o.kind} · {o.year}</small>
                  </span>
                  <span className="mc-shade" />
                </span>
              </span>
            ))}
          </a>
        ))}
      </div>
      </div></div>
    </section>
  )
}
