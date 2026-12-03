import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { projects, inProgress, getProject } from '../data/projects'
import { useReveal } from '../components/ui'
import ProjectCard from '../components/ProjectCard'
import FilmStrip from '../components/FilmStrip'
import BoardingPasses from '../components/BoardingPasses'
import PlaneWindows from '../components/PlaneWindows'
import FocusPhoto from '../components/FocusPhoto'

// Which home hero to show: 'focus' (big headline + autofocus portrait) | 'classic'
const HERO = 'focus'

// Which take on the Off the clock photos to show: 'window' | 'passes' | 'film'
const OFF = 'film'
import { Playground, useGlow, useTyper, Letters, HoverPreview } from '../components/effects'

const PLANE = 'M21.5 12c0-.9-.7-1.5-1.6-1.5h-5.3L9.7 3.2H7.6l2.6 7.3H5.3L3.6 8.2H2l1 3.8-1 3.8h1.6l1.7-2.3h4.9l-2.6 7.3h2.1l4.9-7.3h5.3c.9 0 1.6-.6 1.6-1.5z'

// The divider above Now / Before / Off the clock: a plane flies the line on first view,
// leaving a dashed trail, then hops to whichever column you hover.
function FlightPath({ scope }) {
  const ref = useRef()
  useEffect(() => {
    const el = ref.current, dl = scope.current
    if (!el || !dl) return
    const cols = [...dl.children]
    let x = 0
    const go = (to) => { el.dataset.dir = to < x ? 'l' : 'r'; x = to; el.style.setProperty('--x', `${to}px`) }
    const end = () => el.clientWidth - 26
    const stops = () => cols.map((c) => c.offsetLeft - dl.offsetLeft)
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      el.classList.add('flying')
      requestAnimationFrame(() => go(end()))
    }, { threshold: 1 })
    io.observe(el)
    const offs = cols.map((c, i) => {
      const h = () => { if (el.classList.contains('flying')) go(Math.max(0, stops()[i] - 13)) }
      c.addEventListener('pointerenter', h)
      return () => c.removeEventListener('pointerenter', h)
    })
    const fit = () => { if (el.classList.contains('flying')) { el.classList.add('still'); go(Math.min(x, end())); requestAnimationFrame(() => el.classList.remove('still')) } }
    addEventListener('resize', fit)
    return () => { io.disconnect(); offs.forEach((f) => f()); removeEventListener('resize', fit) }
  }, [scope])
  return (
    <div className="flight" ref={ref} aria-hidden="true">
      <span className="flight-trail" />
      <svg className="flight-plane" viewBox="0 0 24 24"><path d={PLANE} /></svg>
    </div>
  )
}

function Hero() {
  const stage = useRef(), name = useRef(), now = useRef()
  const pv = (slug) => ({ 'data-preview': getProject(slug).cover, 'data-tint': getProject(slug).tint, 'data-cursor': 'View' })
  useGlow(stage)
  useTyper(name)
  return (
    <section className="hello">
      <div className="smear-stage" ref={stage} aria-hidden="true"><span className="glow a" /><span className="glow b" /></div>
      <div className="wrap intro-inner">
        <p className="intro-status"><span className="dot" /> Open to Summer 2027 internships</p>
        <h1 className="intro-hi">
          <span className="intro-name typer" ref={name} data-cursor="Replay" aria-label="Hi, I’m Khushi"><span aria-hidden="true"><Letters text="Hi, I’m Khushi" /></span></span>
          <span className="intro-pic" aria-hidden="true"><img src="img/profile.jpg" alt="" /></span>,<span className="intro-role"> a UX/product designer building intuitive solutions start to&nbsp;end.</span>
        </h1>
        <p className="intro-sub">I study <span className="serif">cognitive science</span>, <span className="serif">data science</span> and <span className="serif">design innovation</span> at UC Berkeley.</p>
        <FlightPath scope={now} />
        <dl className="intro-now" ref={now}>
          <div><dt>Now</dt><dd>Design consultant at <Link to="/work/privy" {...pv('privy')}>Privy</Link>, where my blog redesign is live, and leading the website redesign for DevEval.</dd></div>
          <div><dt>Before</dt><dd>Designed and coded Berkeley Lab’s <Link to="/work/lbnl-esnet" {...pv('lbnl-esnet')}>K–12 STEM site</Link>, then designed <Link to="/work/atlas-agent" {...pv('atlas-agent')}>Atlas Agent</Link> and <Link to="/work/mise" {...pv('mise')}>Mise</Link>.</dd></div>
          <div><dt>Off the clock</dt><dd>Traveling with a little digital camera. <Link to="/about">Some of the photos →</Link></dd></div>
        </dl>
        <HoverPreview scope={now} />
      </div>
    </section>
  )
}

function FocusHero() {
  const name = useRef(), now = useRef()
  const pv = (slug) => ({ 'data-preview': getProject(slug).cover, 'data-tint': getProject(slug).tint, 'data-cursor': 'View' })
  useTyper(name)
  const toContact = (e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }
  return (
    <section className="fh">
      <div className="wrap">
        <div className="fh-grid">
          <div className="fh-copy">
            <h1 className="fh-title">
              <span className="fh-big intro-name typer" ref={name} data-cursor="Replay" aria-label="Hi, I’m Khushi"><span aria-hidden="true"><Letters text="Hi, I’m Khushi" /></span></span>
              <span className="fh-role">a <mark>UX/product designer</mark> building intuitive solutions start to&nbsp;end.</span>
            </h1>
            <p className="fh-lede">I study <span className="serif">cognitive science</span>, <span className="serif">data science</span> and <span className="serif">design innovation</span> at UC&nbsp;Berkeley.</p>
            <p className="fh-status"><span className="dot" /> Open to Summer 2027 internships</p>
            <div className="fh-links">
              <a href="#contact" onClick={toContact} data-cursor="Say hi">Contact me <span className="arr">→</span></a>
              <a href="resume.pdf" target="_blank" rel="noreferrer">Resume <span className="arr">↗</span></a>
            </div>
          </div>
          <FocusPhoto src="img/profile.jpg" alt="Khushi in front of a building at UC Berkeley" />
        </div>
        <div className="fh-now">
          <FlightPath scope={now} />
          <dl className="intro-now" ref={now}>
            <div><dt>Now</dt><dd>Design consultant at <Link to="/work/privy" {...pv('privy')}>Privy</Link>, where my blog redesign is live, and leading the website redesign for DevEval.</dd></div>
            <div><dt>Before</dt><dd>Designed and coded Berkeley Lab’s <Link to="/work/lbnl-esnet" {...pv('lbnl-esnet')}>K–12 STEM site</Link>, then designed <Link to="/work/atlas-agent" {...pv('atlas-agent')}>Atlas Agent</Link> and <Link to="/work/mise" {...pv('mise')}>Mise</Link>.</dd></div>
            <div><dt>Off the clock</dt><dd>Traveling with a little digital camera. <Link to="/about">Some of the photos →</Link></dd></div>
          </dl>
          <HoverPreview scope={now} />
        </div>
      </div>
    </section>
  )
}

function MoreWork() {
  const [hov, setHov] = useState(null)
  const prev = useRef()
  const rest = projects.filter((p) => !p.featured)
  const live = useRef(false)
  live.current = !!hov
  useEffect(() => {
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0
    const loop = () => {
      cx += (x - cx) * 0.15; cy += (y - cy) * 0.15
      if (prev.current) prev.current.style.translate = `${cx.toFixed(1)}px ${cy.toFixed(1)}px`
      raf = live.current || Math.abs(x - cx) + Math.abs(y - cy) > 0.5 ? requestAnimationFrame(loop) : 0
    }
    const m = (e) => { x = e.clientX; y = e.clientY; if (!live.current) { cx = x; cy = y } else if (!raf) raf = requestAnimationFrame(loop) }
    addEventListener('pointermove', m, { passive: true })
    return () => { removeEventListener('pointermove', m); cancelAnimationFrame(raf) }
  }, [])
  const cur = rest.find((p) => p.slug === hov)
  return (
    <div className="plist-wrap">
      <div className="plist">
        {rest.map((p, i) => (
          <Link key={p.slug} to={`/work/${p.slug}`} className="prow reveal" onMouseEnter={() => setHov(p.slug)} onMouseLeave={() => setHov(null)} data-cursor="Open">
            <span className="mono muted hide-sm">0{i + 6}</span>
            <span className="t">{p.title}</span>
            <span className="muted hide-sm" style={{ fontSize: 15 }}>{p.blurb}</span>
            <span className="muted mono hide-sm">{p.year}</span>
            <span className="arr">→</span>
          </Link>
        ))}
        {inProgress.map((p) => (
          <div key={p.title} className="prow soon reveal">
            <span className="mono muted hide-sm">—</span>
            <span className="t">{p.title}</span>
            <span className="muted hide-sm" style={{ fontSize: 15 }}>{p.blurb}</span>
            <span className="muted mono hide-sm">{p.year}</span>
            <span className="pill" style={{ justifySelf: 'end', fontSize: 12 }}>In progress</span>
          </div>
        ))}
      </div>
      <div className={`preview ${cur ? 'on' : ''}`} ref={prev} style={{ '--rot': hov ? `${(rest.findIndex((p) => p.slug === hov) % 2 ? 3 : -3)}deg` : '0deg' }}>
        {cur && (cur.cover ? <img src={cur.cover} alt="" /> : <div className="ph" style={{ background: cur.accent }}>{cur.title}</div>)}
      </div>
    </div>
  )
}

const TOOLBOX = [
  { label: 'Figma', bg: 'rgba(127,183,215,.78)' },
  { label: 'React', bg: 'rgba(236,224,196,.92)' },
  { label: 'User interviews', bg: 'rgba(242,201,76,.72)' },
  { label: 'Usability testing', bg: 'rgba(221,238,255,.92)' },
  { label: 'Design systems', bg: 'rgba(47,127,181,.82)', fg: '#fff' },
  { label: 'HTML / CSS / JS', bg: 'rgba(236,224,196,.92)' },
  { label: 'Prototyping', bg: 'rgba(244,154,193,.7)' },
  { label: 'Claude Code', bg: 'rgba(217,119,87,.75)', fg: '#fff' },
  { label: 'Swift / Xcode', bg: 'rgba(127,183,215,.78)' },
  { label: 'Python · SQL', bg: 'rgba(236,224,196,.92)' },
  { label: 'Accessibility', bg: 'rgba(221,238,255,.92)' },
  { label: 'Cognitive Science', bg: 'rgba(47,127,181,.82)', fg: '#fff' },
]

function CtaCard() {
  return (
    <div className="cta reveal">
      <div>
        <h2 className="h-lg">Say <span className="serif">hi</span>.</h2>
        <p className="muted" style={{ maxWidth: '52ch', marginTop: 14 }}>I’m looking for Summer 2027 internships in UI/UX design, design engineering and product design. If you’re working on something you think I’d like, I’d love to hear about it.</p>
      </div>
      <div className="cta-actions">
        <a className="btn" href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>Get in touch <span className="arr">↗</span></a>
        <a className="btn ghost" href="resume.pdf" target="_blank" rel="noreferrer">Resume</a>
      </div>
    </div>
  )
}

const PASSES = [
  { src: 'img/trip-bled.jpg', caption: 'lake bled', code: 'LJU', city: 'Lake Bled', year: 2026, seat: '12A', color: '#2b2bf2' },
  { src: 'img/trip-maligne.jpg', caption: 'maligne lake', code: 'YEG', city: 'Jasper', year: 2025, seat: '23F', color: '#0f7b5f' },
  { src: 'img/trip-hallstatt.jpg', caption: 'hallstatt', code: 'SZG', city: 'Hallstatt', year: 2026, seat: '7A', color: '#ff5a36' },
  { src: 'img/trip-oahu.jpg', caption: 'diamond head', code: 'HNL', city: 'Oʻahu', year: 2025, seat: '31K', color: '#7b61ff' },
  { src: 'img/trip-centralpark.jpg', caption: 'central park', code: 'JFK', city: 'New York', year: 2026, seat: '18A', color: '#d98f12' },
]

const SNAPS = [
  { src: 'img/trip-bled.jpg', caption: 'lake bled', year: 2026 },
  { src: 'img/trip-maligne.jpg', caption: 'maligne lake', year: 2025, wide: true },
  { src: 'img/trip-hallstatt.jpg', caption: 'hallstatt', year: 2026 },
  { src: 'img/trip-oahu.jpg', caption: 'oʻahu', year: 2025 },
  { src: 'img/trip-garmisch.jpg', caption: 'garmisch', year: 2026, wide: true },
  { src: 'img/trip-sanjuan.jpg', caption: 'san juan', year: 2024 },
  { src: 'img/trip-eibsee.jpg', caption: 'eibsee', year: 2026 },
  { src: 'img/trip-centralpark.jpg', caption: 'central park', year: 2026 },
]

export default function Home() {
  useReveal('home')
  const featured = projects.filter((p) => p.featured)
  return (
    <div className="page">
      {HERO === 'focus' ? <FocusHero /> : <Hero />}

      <section className="section home-work" id="work">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="h-md reveal">Case studies</h2>
            <Link to="/work" className="link-arrow reveal">All case studies →</Link>
          </div>
          <div className="wgrid home-grid">{featured.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}</div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head"><h2 className="h-md reveal">More work</h2><Link to="/designs" className="link-arrow reveal">Browse all designs →</Link></div>
          <MoreWork />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <h2 className="h-md reveal">Off the clock</h2>
            <Link to="/about" className="link-arrow reveal">More photos →</Link>
          </div>
          <p className="muted reveal" style={{ maxWidth: '52ch', margin: '0 0 8px' }}>{OFF === 'window' ? 'I bring a small digital camera when I travel. Scroll to watch the view go by, or drag a shade.' : OFF === 'passes' ? 'I bring a small digital camera when I travel. Hover a ticket to see where it went.' : 'You’ll find me on a plane with my digicam, seeing as much of the world as I can.'}</p>
        </div>
        {OFF === 'window' ? <div className="wrap"><PlaneWindows shots={SNAPS} /></div> : OFF === 'passes' ? <div className="wrap"><BoardingPasses trips={PASSES} /></div> : <FilmStrip shots={SNAPS} />}
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <h2 className="h-md reveal">What I reach for</h2>
            <p className="muted reveal" style={{ maxWidth: '38ch', margin: 0 }}>Research methods, design tools and code. Drag them around.</p>
          </div>
          <div className="reveal">
            <Playground items={TOOLBOX} tape />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap"><CtaCard /></div>
      </section>
    </div>
  )
}
