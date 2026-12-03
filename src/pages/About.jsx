import { Lines, useReveal } from '../components/ui'
import { Polaroid } from '../components/effects'
import Digicam from '../components/Digicam'
import { Doodle } from '../components/Doodles'

const TRIPS = [
  { src: 'img/trip-bled.jpg', caption: 'lake bled', pin: 'alps', year: 2026, tilt: -5 },
  { src: 'img/trip-sanjuan.jpg', caption: 'old san juan', pin: 'sanjuan', year: 2024, tilt: -4 },
  { src: 'img/trip-maligne.jpg', caption: 'maligne lake, jasper', pin: 'jasper', year: 2025, date: '’25 7 30', tilt: 3, wide: true },
  { src: 'img/trip-cabin.jpg', caption: 'cabin selfie', year: 2024, date: '’24 12 22', tilt: -2, alt: 'Mirror selfie with a silver digital camera in a cruise cabin' },
  { src: 'img/trip-oahu.jpg', caption: 'diamond head, oahu', pin: 'oahu', year: 2025, tilt: 4 },
  { src: 'img/trip-garmisch.jpg', caption: 'garmisch, germany', pin: 'alps', year: 2026, date: '’26 5 17', tilt: -3, wide: true },
  { src: 'img/trip-eibsee.jpg', caption: 'eibsee at dusk', pin: 'alps', year: 2026, date: '’26 5 17', tilt: 2 },
  { src: 'img/trip-hallstatt.jpg', caption: 'hallstatt', pin: 'alps', year: 2026, tilt: 3 },
  { src: 'img/trip-mirror.jpg', caption: 'canon in the mirror', year: 2026, tilt: -2, alt: 'Mirror selfie holding a black Canon digital camera' },
  { src: 'img/trip-centralpark.jpg', caption: 'central park in fall', pin: 'nyc', year: 2026, tilt: 4 },
]

// About facts as a sticker sheet: drawn stickers with a handwritten caption under each.
const FACTS = [
  { k: 'Studying', items: [
    { doodle: 'brain', h: 92, label: 'cog sci', full: 'Cognitive Science' },
    { doodle: 'chart', h: 88, label: 'data sci', full: 'Data Science' },
    { doodle: 'pen', h: 92, label: 'design innovation', full: 'Design Innovation' },
    { doodle: 'oski', h: 96, label: 'class of ’28', full: 'UC Berkeley, Class of 2028' },
  ] },
  { k: 'Currently', items: [
    { doodle: 'privy', h: 60, label: 'design consultant', full: 'Design Consultant at Privy' },
    { doodle: 'deveval', h: 84, label: 'ux design consultant', full: 'UX Design Consultant at DevEval' },
  ] },
  { k: 'Looking for', text: 'Summer 2027 internships in UI/UX design, design engineering and product design.' },
  { k: 'Clubs', items: [
    { doodle: 'ux', h: 84, label: 'ux designer', full: 'UX @ Berkeley' },
    { doodle: 'wdb', h: 54, label: 'ux designer', full: 'Web Development @ Berkeley' },
    { doodle: 'blockchain', h: 60, label: 'designer', full: 'Blockchain @ Berkeley' },
  ] },
]
const TILTS = [-6, 4, -3, 6, -4, 3, 5, -6]

function Sticker({ doodle, h, label, full, tilt }) {
  return (
    <figure className="dstk" style={{ '--r': `${tilt}deg`, '--h': `${h}px` }} data-cursor={full} title={full}>
      <Doodle id={doodle} />
      <figcaption>{label}</figcaption>
    </figure>
  )
}

const PRINCIPLES = [
  { f: 'Start with how people think.', b: 'Cognitive science is my lens. Mental models, attention and memory explain why an interface feels easy or hard.' },
  { f: 'Design the system, not the screen.', b: 'At Privy and Newrium, I built templates and components so future pages stay consistent without a designer in the room.' },
  { f: 'Build it out.', b: 'Nothing is more rewarding than seeing my design come to life. I vibe code most of my prototypes with Claude Code, so people can test the real thing instead of a static frame.' },
]

export default function About() {
  useReveal('about')
  // Which take on the photo section to show: 'digicam' | 'scrap' (old strip kept below)
  const PHOTOS = 'digicam'
  return (
    <div className="page">
      <header className="phead wrap">
        <div className="eyebrow">About</div>
        <h1 className="h-xl in" style={{ marginTop: 18 }}>
          <Lines lines={['Hey, I’m Khushi —', <span key="s">I design <span className="serif">&amp; build</span>.</span>]} />
        </h1>
      </header>

      <section className="wrap" style={{ paddingBottom: 100 }}>
        <div className="about-grid">
          <div className="portrait-board reveal">
            <Polaroid src="img/profile.jpg" alt="Khushi Madan standing in front of a Berkeley campus building" caption="berkeley, ca" tilt={-2.5} />
            <span className="stamp-postal" aria-hidden="true"><b>BERKELEY</b><small>CA · 94720</small></span>
          </div>
          <div className="about-body">
            <p className="reveal">I’m a student at <strong>UC Berkeley</strong> studying <strong>Cognitive Science and Data Science, with Design Innovation</strong>. I work where human behavior meets technology: I figure out why something feels confusing, then design — and often build — the version that doesn’t.</p>
            <p className="reveal">I’m a design consultant for <strong>Privy</strong>, where my blog redesign is live, and I lead the website redesign for <strong>DevEval</strong>, an AI technical-interview platform. Before that, I designed and built ESnet’s K–12 outreach site at <strong>Lawrence Berkeley National Lab</strong> and consulted for <strong>Atlas Agent</strong> and the <strong>Newrium Foundation</strong>.</p>
            <p className="reveal">I design in Figma and prototype in code with React and HTML/CSS. I use AI tools like Claude to try ideas quickly and vibe code working prototypes, so I can test the real thing instead of a static frame. On campus, I design with <strong>UX @ Berkeley</strong>, <strong>Web Development @ Berkeley</strong> and <strong>Blockchain @ Berkeley</strong>. I’ve also taught Python and Scratch to younger students.</p>

            <div className="facts">
              {FACTS.map((f) => (
                <div className="fact patch-card reveal" key={f.k}>
                  <div className="k">{f.k}</div>
                  {f.text ? <div className="v">{f.text}</div> : (
                    <>
                      <p className="sr-only">{f.items.map((x) => x.full).join(', ')}</p>
                      <div className="patches" aria-hidden="true">
                        {f.items.map((x, i) => <Sticker key={x.doodle} {...x} tilt={TILTS[(f.k.length + i) % TILTS.length]} />)}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow reveal">Principles</div>
              <h2 className="h-lg reveal" style={{ marginTop: 14 }}>How I <span className="serif">approach</span> design.</h2>
            </div>
            <p className="muted reveal" style={{ margin: 0 }}>Hover or tap a card ↘</p>
          </div>
          <div className="flip-grid">
            {PRINCIPLES.map((x, i) => (
              <div className="flip reveal" key={x.f} tabIndex={0} onClick={(e) => e.currentTarget.classList.toggle('on')} data-cursor="Flip">
                <div className="flip-in">
                  <div className="flip-f"><span className="mono muted">0{i + 1}</span><h4>{x.f}</h4></div>
                  <div className="flip-b">{x.b}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section scrap-sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow reveal">Off the clock</div>
              <h2 className="h-lg reveal" style={{ marginTop: 14 }}>Through my <span className="serif">digicam</span>.</h2>
            </div>
            <p className="muted reveal" style={{ margin: 0 }}>{PHOTOS === 'digicam' ? 'I bring a small digital camera when I travel. Flip through it ↘' : 'I bring a small digital camera when I travel. Drag the photos around ↘'}</p>
          </div>
        </div>
        {PHOTOS === 'digicam' ? <div className="wrap"><Digicam trips={TRIPS} /></div> : (
        <div className="scrap reveal">
          {TRIPS.map((t, i) => (
            <Polaroid key={t.src} src={t.src} alt={t.alt || `Photo of ${t.caption}`} caption={t.caption} year={t.year} tilt={t.tilt}
              tape={i % 3 !== 1} style={{ '--ratio': t.wide ? '4 / 3' : '4 / 5', '--w': t.wide ? '300px' : '230px', '--dy': `${[0, 26, -8, 18, -4, 30, 6, -10, 22, 0][i]}px` }} />
          ))}
        </div>
        )}
      </section>
    </div>
  )
}
