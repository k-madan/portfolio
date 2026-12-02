import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { projects, inProgress, getProject } from '../data/projects'
import { useReveal } from '../components/ui'
import ProjectCard from '../components/ProjectCard'
import { Playground, useGlow, useTyper, Letters, HoverPreview, Polaroid } from '../components/effects'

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
          Hi, I’m <span className="intro-name typer" ref={name} data-cursor="Replay" aria-label="Khushi"><span aria-hidden="true"><Letters text="Khushi" /></span></span>
          <span className="intro-pic" aria-hidden="true"><img src="img/profile.jpg" alt="" /></span>, a product designer who also writes the&nbsp;code.
        </h1>
        <p className="intro-sub">I study <span className="serif">cognitive science</span>, data science and design at UC Berkeley. I like figuring out why something feels confusing, then designing (and often building) the version that doesn’t.</p>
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
  { label: 'Figma', bg: '#111014' },
  { label: 'React', bg: '#2b2bf2' },
  { label: 'User interviews', bg: '#FF5A36' },
  { label: 'Usability testing', bg: '#E8E2FF', fg: '#2b2bf2' },
  { label: 'Design systems', bg: '#0F7B5F' },
  { label: 'HTML / CSS / JS', bg: '#F2C94C', fg: '#111' },
  { label: 'Prototyping', bg: '#7B61FF' },
  { label: 'Claude Code', bg: '#D97757' },
  { label: 'Swift / Xcode', bg: '#F05138' },
  { label: 'Python · SQL', bg: '#1E3A5F' },
  { label: 'Accessibility', bg: '#ffffff', fg: '#111' },
  { label: 'Cognitive Science', bg: '#C7E2B6', fg: '#14361f' },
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

const SNAPS = [
  { src: 'img/trip-bled.jpg', caption: 'lake bled', year: 2026, tilt: -4 },
  { src: 'img/trip-maligne.jpg', caption: 'maligne lake', year: 2025, tilt: 3, wide: true },
  { src: 'img/trip-hallstatt.jpg', caption: 'hallstatt', year: 2026, tilt: -2 },
  { src: 'img/trip-centralpark.jpg', caption: 'central park', year: 2026, tilt: 4 },
]

export default function Home() {
  useReveal('home')
  const featured = projects.filter((p) => p.featured)
  return (
    <div className="page">
      <Hero />

      <section className="section home-work" id="work">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="h-md reveal">Selected work</h2>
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
          <p className="muted reveal" style={{ maxWidth: '52ch', margin: '0 0 8px' }}>I bring a small digital camera when I travel. Hover a photo to frame it, or drag it around.</p>
        </div>
        <div className="scrap scrap-home reveal">
          {SNAPS.map((t, i) => (
            <Polaroid key={t.src} src={t.src} alt={`Photo of ${t.caption}`} caption={t.caption} year={t.year} tilt={t.tilt} tape={i % 2 === 0}
              style={{ '--ratio': t.wide ? '4 / 3' : '4 / 5', '--w': t.wide ? '300px' : '230px', '--dy': `${[0, 24, -6, 16][i]}px` }} />
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <h2 className="h-md reveal">What I reach for</h2>
            <p className="muted reveal" style={{ maxWidth: '38ch', margin: 0 }}>Research methods, design tools and code. Drag them around.</p>
          </div>
          <div className="reveal">
            <Playground items={TOOLBOX} />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap"><CtaCard /></div>
      </section>
    </div>
  )
}
