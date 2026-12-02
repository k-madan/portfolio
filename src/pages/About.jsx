import { Lines, useReveal } from '../components/ui'
import { Polaroid } from '../components/effects'
import { education } from '../data/resume'

const TRIPS = [
  { src: 'img/trip-sanjuan.jpg', caption: 'old san juan', year: 2024, tilt: -4 },
  { src: 'img/trip-maligne.jpg', caption: 'maligne lake, jasper', year: 2025, tilt: 3, wide: true },
  { src: 'img/trip-cabin.jpg', caption: 'cabin selfie', year: 2024, tilt: -2, alt: 'Mirror selfie with a silver digital camera in a cruise cabin' },
  { src: 'img/trip-oahu.jpg', caption: 'diamond head, oahu', year: 2025, tilt: 4 },
  { src: 'img/trip-garmisch.jpg', caption: 'garmisch, germany', year: 2026, tilt: -3, wide: true },
  { src: 'img/trip-eibsee.jpg', caption: 'eibsee at dusk', year: 2026, tilt: 2 },
  { src: 'img/trip-bled.jpg', caption: 'lake bled', year: 2026, tilt: -5 },
  { src: 'img/trip-hallstatt.jpg', caption: 'hallstatt', year: 2026, tilt: 3 },
  { src: 'img/trip-mirror.jpg', caption: 'canon in the mirror', year: 2026, tilt: -2, alt: 'Mirror selfie holding a black Canon digital camera' },
  { src: 'img/trip-centralpark.jpg', caption: 'central park in fall', year: 2026, tilt: 4 },
]

const PRINCIPLES = [
  { f: 'Start with how people think.', b: 'Cognitive science is my lens. Mental models, attention and memory explain why an interface feels easy or hard.' },
  { f: 'Design the system, not the screen.', b: 'At Privy and Newrium, I built templates and components so future pages stay consistent without a designer in the room.' },
  { f: 'Prototype in the real medium.', b: 'When a static frame can’t answer the question, I build it: HTML/CSS at Berkeley Lab, React for VERA, a voice buddy for Mise.' },
]

export default function About() {
  useReveal('about')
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
            <p className="reveal">I design in Figma and prototype in code — React, HTML/CSS and AI coding tools — when that’s the fastest way to learn. On campus, I design with <strong>UX @ Berkeley</strong>, <strong>Web Development @ Berkeley</strong> and <strong>Blockchain @ Berkeley</strong>. I’ve also taught Python and Scratch to younger students.</p>

            <div className="facts">
              <div className="fact reveal"><div className="k">Studying</div><div className="v">{education.degree}<br /><span className="muted">UC Berkeley · Class of 2028</span></div></div>
              <div className="fact reveal"><div className="k">Currently</div><div className="v">Design Consultant, Privy<br />UX Design Consultant, DevEval</div></div>
              <div className="fact reveal"><div className="k">Looking for</div><div className="v">Summer 2027 internships in UI/UX design, design engineering & product design</div></div>
              <div className="fact reveal"><div className="k">Recognition</div><div className="v">2nd Place — SFHS × Girls Who Code Hackathon (Slice Safe)</div></div>
            </div>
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
            <p className="muted reveal" style={{ margin: 0 }}>I bring a small digital camera when I travel. Drag the photos around ↘</p>
          </div>
        </div>
        <div className="scrap reveal">
          {TRIPS.map((t, i) => (
            <Polaroid key={t.src} src={t.src} alt={t.alt || `Photo of ${t.caption}`} caption={t.caption} year={t.year} tilt={t.tilt}
              tape={i % 3 !== 1} style={{ '--ratio': t.wide ? '4 / 3' : '4 / 5', '--w': t.wide ? '300px' : '230px', '--dy': `${[0, 26, -8, 18, -4, 30, 6, -10, 22, 0][i]}px` }} />
          ))}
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
    </div>
  )
}
