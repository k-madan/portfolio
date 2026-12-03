import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { projects } from '../data/projects'
import { contact } from '../data/resume'
import { useCopy, Magnetic } from './ui'

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/work', label: 'Case Studies', short: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/resume', label: 'Resume' },
]

/* ───── Floating pill nav with sliding active blob ───── */
export function Nav({ theme, toggleTheme, openCmd }) {
  const loc = useLocation()
  const wrap = useRef()
  const [blob, setBlob] = useState({ left: 0, width: 0 })
  const [hide, setHide] = useState(false)

  useLayoutEffect(() => {
    const a = wrap.current?.querySelector('a.active')
    if (a) setBlob({ left: a.offsetLeft, width: a.offsetWidth })
    else setBlob((b) => ({ ...b, width: 0 }))
  }, [loc.pathname])

  useEffect(() => {
    let last = scrollY
    const on = () => { const y = scrollY; setHide(y > last && y > 300); last = y }
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])

  return (
    <nav className={`nav ${hide ? 'hide' : ''}`} aria-label="Main">
      <Link to="/" className="logo" aria-label="Khushi Madan — home">k</Link>
      <div className="nav-links" ref={wrap}>
        <span className="nav-blob" style={{ left: blob.left, width: blob.width }} />
        {LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end}>
            {l.short ? <><span className="long">{l.label}</span><span className="short-l">{l.short}</span></> : l.label}
          </NavLink>
        ))}
      </div>
      <div className="nav-tools">
        <button className="icon-btn k" onClick={openCmd} aria-label="Open command menu" title="Command menu (⌘K)"><span className="kbd">⌘K</span></button>
        <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle dark mode" title="Toggle theme">
          {theme === 'dark' ? '☀︎' : '☾'}
        </button>
      </div>
    </nav>
  )
}

/* ───── Custom cursor: a Figma-style multiplayer pointer with a name tag.
   Idle → the tag says "Khushi" (like a collaborator in the file).
   Over [data-cursor] → the tag shows that label in the section's accent color. ───── */
export function Cursor() {
  const ref = useRef(), tag = useRef()
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches) return
    const el = ref.current, lbl = tag.current, root = document.documentElement
    let x = -100, y = -100, raf = 0, idle, cur = null, state = ''
    // set state with data attributes only — no React re-render per move
    const set = (s, text = '', tint = '') => {
      if (s !== state) { el.dataset.state = s; state = s }
      if (lbl.textContent !== text) lbl.textContent = text
      if (tint) el.style.setProperty('--cur', tint); else el.style.removeProperty('--cur')
    }
    const read = (target) => {
      if (target?.closest?.('input, textarea, select, [contenteditable]')) { cur = null; return set('hidden') }
      const t = target?.closest?.('[data-cursor], a, button, summary, [role="button"], .sticker')
      if (t === cur && state !== 'idle') return
      cur = t
      const tint = t ? getComputedStyle(t).getPropertyValue('--accent').trim() : ''
      if (t?.dataset?.cursor) set('label', t.dataset.cursor, tint)
      else if (t) set('link', '', tint)
      else set('')
    }
    const paint = () => { raf = 0; el.style.transform = `translate3d(${x}px, ${y}px, 0)` }
    const move = (e) => {
      x = e.clientX; y = e.clientY
      if (!raf) raf = requestAnimationFrame(paint)
      if (!el.dataset.shown) { el.dataset.shown = ''; root.classList.add('has-cursor') }
      clearTimeout(idle)
      if (state === 'idle') set('')
      read(e.target)
      idle = setTimeout(() => { if (!cur && state === '') set('idle', 'Khushi') }, 2200)
    }
    // the page moves under a still pointer while scrolling: re-check what is under it
    let sraf = 0
    const scroll = () => { if (sraf || !el.dataset.shown) return; sraf = requestAnimationFrame(() => { sraf = 0; read(document.elementFromPoint(x, y)) }) }
    const leave = () => set('hidden')
    const enter = () => { if (state === 'hidden') set('') }
    addEventListener('pointermove', move, { passive: true })
    addEventListener('scroll', scroll, { passive: true })
    document.addEventListener('pointerleave', leave); document.addEventListener('pointerenter', enter)
    return () => {
      cancelAnimationFrame(raf); cancelAnimationFrame(sraf); clearTimeout(idle)
      removeEventListener('pointermove', move); removeEventListener('scroll', scroll)
      document.removeEventListener('pointerleave', leave); document.removeEventListener('pointerenter', enter)
      root.classList.remove('has-cursor')
    }
  }, [])
  return (
    <div className="mcur" ref={ref} aria-hidden="true">
      <svg className="mcur-arrow" width="22" height="24" viewBox="0 0 22 24"><path d="M2 2 L19 10.5 L11.2 12.6 L7.6 20.5 Z" /></svg>
      <span ref={tag} className="mcur-tag" />
    </div>
  )
}

/* ───── ⌘K command palette ───── */
export function CommandPalette({ open, setOpen, toggleTheme }) {
  const nav = useNavigate()
  const copy = useCopy()
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const items = useMemo(() => [
    ...LINKS.map((l) => ({ g: 'Page', label: l.label, run: () => nav(l.to) })),
    ...projects.map((p) => ({ g: 'Case study', label: p.title + ' — ' + p.client, run: () => nav('/work/' + p.slug) })),
    { g: 'Action', label: 'Copy email address', run: () => copy(contact.email, 'Email copied') },
    { g: 'Action', label: 'Download resume (PDF)', run: () => window.open('resume.pdf', '_blank') },
    { g: 'Action', label: 'Toggle dark mode', run: toggleTheme },
    { g: 'Link', label: 'LinkedIn', run: () => window.open(contact.linkedin, '_blank') },
    { g: 'Link', label: 'GitHub', run: () => window.open(contact.github, '_blank') },
  ], [nav, copy, toggleTheme])
  const list = items.filter((i) => (i.label + i.g).toLowerCase().includes(q.toLowerCase()))

  useEffect(() => {
    const key = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen((o) => !o) }
      if (e.key === 'Escape') setOpen(false)
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [setOpen])
  useEffect(() => { setSel(0) }, [q])
  useEffect(() => { if (!open) setQ('') }, [open])
  if (!open) return null
  const run = (i) => { setOpen(false); i?.run() }
  return (
    <div className="cmdk-bg" onClick={() => setOpen(false)}>
      <div className="cmdk" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Command menu">
        <input
          autoFocus placeholder="Where to? Search pages, case studies, actions…" value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, list.length - 1)) }
            if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)) }
            if (e.key === 'Enter') run(list[sel])
          }}
        />
        <ul>
          {list.map((i, n) => (
            <li key={i.label} className={n === sel ? 'sel' : ''} onMouseEnter={() => setSel(n)} onClick={() => run(i)}>
              <span>{i.label}</span><span className="g">{i.g}</span>
            </li>
          ))}
          {!list.length && <li className="muted">No results</li>}
        </ul>
        <div className="foot-hint"><span><span className="kbd">↑↓</span> move</span><span><span className="kbd">↵</span> open</span><span><span className="kbd">esc</span> close</span></div>
      </div>
    </div>
  )
}

/* ───── Route-change curtain + scroll restore ───── */
export function RouteFx() {
  const { pathname } = useLocation()
  const prev = useRef(pathname)
  const [run, setRun] = useState(0)
  useEffect(() => {
    if (prev.current === pathname) return
    prev.current = pathname
    setRun((r) => r + 1)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return <div key={run} className={`curtain ${run ? 'run' : ''}`} />
}

/* ───── Live Berkeley clock ───── */
function useClock() {
  const fmt = () => new Date().toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', minute: '2-digit' })
  const [t, setT] = useState(fmt)
  useEffect(() => { const i = setInterval(() => setT(fmt()), 15000); return () => clearInterval(i) }, [])
  return t
}


// A paper plane that skywrites a heart with its dashed trail, then lands by the headline.
const SKY = 'M4 160 C60 162 120 152 158 130 C104 100 78 56 106 32 C130 14 158 32 158 58 C158 32 186 14 210 32 C238 56 212 100 158 130 C192 146 240 122 272 40'
function SkyPlane() {
  const svg = useRef(), trail = useRef(), reveal = useRef(), plane = useRef()
  useEffect(() => {
    const el = svg.current, tr = trail.current, len = tr.getTotalLength()
    const place = (p) => {
      const a = tr.getPointAtLength(p * len), b = tr.getPointAtLength(Math.min(len, p * len + 0.5))
      const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI
      plane.current.setAttribute('transform', `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${ang.toFixed(1)})`)
      reveal.current.style.strokeDashoffset = String(1 - p)
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { place(1); el.classList.add('landed'); return }
    place(0)
    let raf = 0
    const fly = () => {
      const t0 = performance.now(), dur = 3200
      const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
      const step = (now) => {
        const x = Math.min(1, (now - t0) / dur)
        place(ease(x))
        if (x < 1) raf = requestAnimationFrame(step); else el.classList.add('landed')
      }
      el.classList.add('flying'); raf = requestAnimationFrame(step)
    }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); setTimeout(fly, 250) } }, { threshold: 0.6 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [])
  return (
    <svg className="talk-plane" ref={svg} viewBox="0 0 280 170" aria-hidden="true">
      <defs><mask id="sky-reveal" maskUnits="userSpaceOnUse" x="-20" y="-20" width="320" height="210"><path ref={reveal} d={SKY} pathLength="1" className="sky-reveal" /></mask></defs>
      <path ref={trail} d={SKY} className="sky-trail" mask="url(#sky-reveal)" />
      <g ref={plane} className="sky-plane">
        <g className="sky-bob">
          <path className="wing" d="M-20 -11 L22 0 L-11 13 Z" />
          <path className="fold" d="M22 0 L-11 13 L-7 2 Z" />
          <path className="keel" d="M-7 2 L-13 15 L-11 13" />
        </g>
      </g>
    </svg>
  )
}

/* ───── Contact + footer ───── */
export function Footer() {
  const copy = useCopy()
  const time = useClock()
  return (
    <footer className="contact talk" id="contact">
      <div className="wrap">
        <div className="talk-head reveal">
          <SkyPlane />
          <h2 className="talk-title">Reach out!</h2>
        </div>
        <p className="talk-lede reveal">I’m always up for a good conversation about design, research or traveling. If you think I’d fit your team, reach out.</p>
        <div className="talk-actions reveal">
          <Magnetic>
            <button className="copy-mail" onClick={() => copy(contact.email, 'Email copied')} data-cursor="Copy">
              {contact.email} <span aria-hidden>⧉</span>
            </button>
          </Magnetic>
          <div className="talk-links">
            <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={contact.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="resume.pdf" target="_blank" rel="noreferrer">Resume ↗</a>
          </div>
        </div>
        <div className="foot">
          <span>© {new Date().getFullYear()} Khushi Madan — designed & built in React</span>
          <span>Berkeley, CA · {time} PT</span>
        </div>
      </div>
    </footer>
  )
}
