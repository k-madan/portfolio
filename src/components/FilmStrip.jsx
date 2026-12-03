import { useEffect, useRef } from 'react'

// The plane from the top of the page tows a strip of negatives across as you scroll.
// The strip is cut into segments that follow a slow sine wave, so it ripples like real
// film, and a sheen slides over it as it moves. Each frame develops from a negative into
// the photo once it is well inside the screen.

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const AMP = 12          // wave height in px
const WAVES = 1.1       // wave crests across the screen

export default function FilmStrip({ shots }) {
  const sec = useRef(), strip = useRef()
  useEffect(() => {
    const el = sec.current, st = strip.current
    const segs = [...st.querySelectorAll('.fs-seg')]
    const frames = segs.filter((s) => s.classList.contains('fs-frame'))
    if (reduced()) { frames.forEach((f) => f.classList.add('dev')); return }
    let raf = 0, on = false
    const tick = (now) => {
      raf = 0
      const r = el.getBoundingClientRect(), vh = innerHeight, vw = innerWidth
      // runs 0→1 while the section crosses the screen; the strip moves about as fast as the page
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)))
      const last = segs[segs.length - 1]
      const x0 = vw * 0.55, x1 = vw * 0.4 - (last.offsetLeft + last.offsetWidth)
      const x = x0 + (x1 - x0) * p
      st.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`
      const k = (Math.PI * 2 * WAVES) / vw, t = now / 1000 * 0.9
      const wave = (sx) => AMP * Math.sin(sx * k - t)
      segs.forEach((s) => {
        const l = x + s.offsetLeft, w = s.offsetWidth
        const yl = wave(l), yr = wave(l + w)
        // pin each segment's left edge to the wave and skew so the right edge meets the next one
        s.style.transform = `translateY(${yl.toFixed(2)}px) skewY(${(Math.atan2(yr - yl, w) * 180 / Math.PI).toFixed(3)}deg)`
        s.style.setProperty('--sx', ((l + w / 2) / vw).toFixed(3))
        if (s.classList.contains('fs-frame') && !s.classList.contains('dev') && l + w / 2 < vw * 0.8) s.classList.add('dev')
      })
      if (on) raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) raf = requestAnimationFrame(tick) }, { rootMargin: '100px 0px' })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [])

  return (
    <div className="fs" ref={sec}>
      <div className="fs-strip" ref={strip}>
        <span className="fs-tow" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M21.5 12c0-.9-.7-1.5-1.6-1.5h-5.3L9.7 3.2H7.6l2.6 7.3H5.3L3.6 8.2H2l1 3.8-1 3.8h1.6l1.7-2.3h4.9l-2.6 7.3h2.1l4.9-7.3h5.3c.9 0 1.6-.6 1.6-1.5z" /></svg>
          <i />
        </span>
        <span className="fs-seg fs-lead" aria-hidden="true"><em>KM 400</em></span>
        {shots.map((s, i) => (
          <figure className={`fs-seg fs-frame${s.wide ? ' wide' : ''}`} key={s.src} data-cursor={s.caption}>
            <span className="fs-pic">
              <img className="neg" src={s.src} alt="" aria-hidden="true" loading="lazy" />
              <img className="pos" src={s.src} alt={`Photo of ${s.caption}`} loading="lazy" />
            </span>
            <figcaption><b>{String(i + 1).padStart(2, '0')}A</b> {s.caption} <i>’{String(s.year).slice(2)}</i></figcaption>
          </figure>
        ))}
        <span className="fs-seg fs-lead end" aria-hidden="true"><em>▸ KM 400</em></span>
      </div>
    </div>
  )
}
