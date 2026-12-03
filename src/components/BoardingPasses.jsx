import { useEffect, useRef, useState } from 'react'

// A row of boarding passes. Hover (or tap) one: its stub tears off along the
// perforation and the photo from that trip slides up out of the ticket.
// As you scroll in, a plane swoops down across the section and each pass drops
// into place as the plane flies over it.

const PLANE = 'M21.5 12c0-.9-.7-1.5-1.6-1.5h-5.3L9.7 3.2H7.6l2.6 7.3H5.3L3.6 8.2H2l1 3.8-1 3.8h1.6l1.7-2.3h4.9l-2.6 7.3h2.1l4.9-7.3h5.3c.9 0 1.6-.6 1.6-1.5z'
const LIFT = 150 // how far above the row the flight path starts
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const bars = (seed) => {
  let s = seed, x = 0
  const out = []
  while (x < 96) { s = (s * 9301 + 49297) % 233280; const w = 1 + (s % 3); if (s % 5) out.push([x, w]); x += w + 1 }
  return out
}

function Barcode({ seed, vertical }) {
  return (
    <svg className={`bp-bar${vertical ? ' v' : ''}`} viewBox="0 0 96 20" preserveAspectRatio="none" aria-hidden="true">
      {bars(seed).map(([x, w]) => <rect key={x} x={x} y="0" width={w} height="20" />)}
    </svg>
  )
}

export default function BoardingPasses({ trips }) {
  const [open, setOpen] = useState(null)
  const sky = useRef(), svg = useRef(), trail = useRef(), reveal = useRef(), plane = useRef(), row = useRef()

  useEffect(() => {
    const el = sky.current, passes = [...row.current.children]
    if (reduced()) { passes.forEach((p) => p.dataset.landed = '1'); return }
    let W = 0, H = 0, len = 0, raf = 0, on = false
    const layout = () => {
      W = el.clientWidth; H = el.clientHeight + LIFT
      svg.current.setAttribute('viewBox', `0 0 ${W} ${H}`)
      const d = `M-40 ${LIFT + 6} C${W * 0.14} ${LIFT - 30} ${W * 0.24} ${H * 0.64} ${W * 0.44} ${H * 0.52} S${W * 0.8} ${LIFT + 10} ${W + 60} ${LIFT - 6}`
      trail.current.setAttribute('d', d); reveal.current.setAttribute('d', d)
      len = trail.current.getTotalLength()
    }
    const tick = () => {
      raf = 0
      const r = el.getBoundingClientRect(), vh = innerHeight
      const p = Math.min(1, Math.max(0, (vh * 0.95 - r.top) / (vh * 0.75)))
      const a = trail.current.getPointAtLength(p * len), b = trail.current.getPointAtLength(Math.min(len, p * len + 1))
      const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI
      plane.current.style.transform = `translate(${a.x.toFixed(1)}px, ${(a.y - LIFT).toFixed(1)}px) rotate(${ang.toFixed(1)}deg)`
      plane.current.style.opacity = p > 0 && p < 1 ? 1 : 0
      reveal.current.style.strokeDashoffset = String(1 - p)
      const er = el.getBoundingClientRect()
      passes.forEach((ps) => {
        if (ps.dataset.landed) return
        const pr = ps.getBoundingClientRect()
        const x = pr.left - er.left
        // land as the plane passes; passes scrolled off to the right land as it leaves
        if (a.x > x + pr.width * 0.35 || (x + pr.width * 0.35 > W && p > 0.85)) ps.dataset.landed = '1'
      })
    }
    const req = () => { if (on && !raf) raf = requestAnimationFrame(tick) }
    layout()
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; req() }, { rootMargin: '200px 0px' })
    io.observe(el)
    const rs = () => { layout(); req() }
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', rs)
    return () => { io.disconnect(); removeEventListener('scroll', req); removeEventListener('resize', rs); cancelAnimationFrame(raf) }
  }, [])

  return (
    <div className="bp-sky" ref={sky}>
    <svg className="bp-flight" ref={svg} aria-hidden="true" style={{ top: -LIFT }}>
      <defs><mask id="bp-reveal" maskUnits="userSpaceOnUse" x="-100" y="-100" width="5000" height="2000"><path ref={reveal} pathLength="1" className="bp-reveal" /></mask></defs>
      <path ref={trail} className="bp-trail" mask="url(#bp-reveal)" />
    </svg>
    <svg className="bp-flyer" ref={plane} viewBox="0 0 24 24" aria-hidden="true"><path d={PLANE} /></svg>
    <div className="bp-row" ref={row}>
      {trips.map((t, i) => (
        <div key={t.code} className={`bp${open === i ? ' open' : ''}`} style={{ '--c': t.color, '--r': `${[-2, 1.5, -1, 2, -1.5][i % 5]}deg` }}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)} onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(null)}
          onClick={() => setOpen(open === i ? null : i)} tabIndex={0} onFocus={() => setOpen(i)} onBlur={() => setOpen(null)}
          role="button" aria-label={`Trip to ${t.city}, ${t.year}. Show photo`} data-cursor="Board">
          <figure className="bp-photo">
            <img src={t.src} alt={`Photo of ${t.caption}`} loading="lazy" />
            <figcaption>{t.caption}</figcaption>
          </figure>
          <div className="bp-ticket">
            <div className="bp-main">
              <div className="bp-head"><b>KM AIR</b><span>BOARDING PASS</span></div>
              <div className="bp-route">
                <div><small>From</small><strong>BKY</strong><em>Berkeley</em></div>
                <svg className="bp-plane" viewBox="0 0 24 24" aria-hidden="true"><path d="M21.5 12c0-.9-.7-1.5-1.6-1.5h-5.3L9.7 3.2H7.6l2.6 7.3H5.3L3.6 8.2H2l1 3.8-1 3.8h1.6l1.7-2.3h4.9l-2.6 7.3h2.1l4.9-7.3h5.3c.9 0 1.6-.6 1.6-1.5z" /></svg>
                <div><small>To</small><strong>{t.code}</strong><em>{t.city}</em></div>
              </div>
              <div className="bp-meta">
                <div><small>Passenger</small>KHUSHI M.</div>
                <div><small>Flight</small>KM {String(t.year).slice(2)}{i + 1}</div>
                <div><small>Seat</small>{t.seat}</div>
                <div><small>Carry-on</small>1 digicam</div>
              </div>
              <Barcode seed={i * 37 + 11} />
            </div>
            <div className="bp-stub">
              <small>{t.year}</small>
              <strong>{t.code}</strong>
              <span>Seat {t.seat}</span>
              <Barcode seed={i * 53 + 5} vertical />
            </div>
          </div>
        </div>
      ))}
    </div>
    </div>
  )
}
