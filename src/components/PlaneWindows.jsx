import { useEffect, useRef, useState } from 'react'

// A cabin wall with a row of plane windows. One long strip of sunrise sky and
// travel photos scrolls past behind all of them as you scroll the page, so the
// view moves continuously from window to window. Each shade can be dragged.

const SKY_GAP = 220, SHOT_W = 380
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const CLOUDS = [[60, 30, 160], [420, 70, 120], [760, 22, 200], [1180, 84, 140], [1560, 40, 180], [1980, 64, 150], [2400, 28, 190], [2840, 76, 130], [3260, 36, 170], [3700, 60, 150]]

function Strip({ shots }) {
  return (
    <>
      {[0, 1].map((rep) => shots.map((s) => (
        <span className="pw-seg" key={`${rep}${s.src}`}>
          <span className="pw-gap" />
          <img src={s.src} alt="" draggable="false" />
        </span>
      )))}
    </>
  )
}

function Shade({ start }) {
  const [h, setH] = useState(start)
  const drag = useRef(null)
  const down = (e) => {
    e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { y: e.clientY, h, box: e.currentTarget.parentElement.getBoundingClientRect().height }
  }
  const move = (e) => {
    const d = drag.current; if (!d) return
    setH(Math.min(88, Math.max(0, d.h + ((e.clientY - d.y) / d.box) * 100)))
  }
  return (
    <span className="pw-shade" style={{ height: `${h}%` }}>
      <span className="pw-lip" onPointerDown={down} onPointerMove={move} onPointerUp={() => { drag.current = null }} onPointerCancel={() => { drag.current = null }}
        role="slider" aria-label="Window shade" aria-valuemin={0} aria-valuemax={88} aria-valuenow={Math.round(h)} tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'ArrowDown') setH((v) => Math.min(88, v + 8)); if (e.key === 'ArrowUp') setH((v) => Math.max(0, v - 8)) }}
        data-cursor="Drag the shade"><i /></span>
    </span>
  )
}

export default function PlaneWindows({ shots }) {
  const wall = useRef()
  const [now, setNow] = useState(shots[0])
  const nowRef = useRef(shots[0])

  useEffect(() => {
    const el = wall.current
    const wins = [...el.querySelectorAll('.pw-win')]
    const strips = wins.map((w) => w.querySelector('.pw-strip'))
    const clouds = wins.map((w) => w.querySelector('.pw-clouds'))
    const period = shots.length * (SKY_GAP + SHOT_W) // the strip holds two copies, so it loops seamlessly
    let raf = 0, on = false, t0 = performance.now()
    const tick = (now) => {
      raf = 0
      const r = el.getBoundingClientRect(), vh = innerHeight
      const p = reduced() ? 0.08 : Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)))
      const er = el.getBoundingClientRect()
      const travel = period * 1.4
      const drift = reduced() ? 0 : ((now - t0) / 1000) * 14 // a slow cruise even when you stop scrolling
      const off = (p * travel + drift) % period
      wins.forEach((w, i) => {
        const wx = w.getBoundingClientRect().left - er.left
        strips[i].style.transform = `translate3d(${(-off - wx).toFixed(1)}px,0,0)`
        clouds[i].style.transform = `translate3d(${(-(off * 1.5) % 1800 - wx).toFixed(1)}px,0,0)`
      })
      // which photo is passing the middle window
      const mid = wins[Math.floor(wins.length / 2)]
      const mx = ((mid.getBoundingClientRect().left - er.left) + mid.offsetWidth / 2 + off) % period
      const k = Math.min(shots.length - 1, Math.max(0, Math.floor((mx - SKY_GAP / 2) / (SKY_GAP + SHOT_W))))
      if (nowRef.current !== shots[k]) { nowRef.current = shots[k]; setNow(shots[k]) }
      if (on && !reduced()) raf = requestAnimationFrame(tick)
    }
    const start = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) start() }, { rootMargin: '80px 0px' })
    io.observe(el)
    addEventListener('scroll', start, { passive: true })
    return () => { io.disconnect(); removeEventListener('scroll', start); cancelAnimationFrame(raf) }
  }, [shots])

  return (
    <div className="pw-wall" ref={wall}>
      <div className="pw-row">
        {[46, 16, 8].map((shade, i) => (
          <div className={`pw-win w${i}`} key={i}>
            <span className="pw-glass">
              <span className="pw-strip"><Strip shots={shots} /></span>
              <span className="pw-clouds" aria-hidden="true">
                {[0, 1].map((rep) => CLOUDS.map(([x, y, w]) => <i key={`${rep}-${x}`} style={{ left: x + rep * 1800, top: `${y}%`, width: w }} />))}
              </span>
              <span className="pw-shine" aria-hidden="true" />
              <Shade start={shade} />
            </span>
          </div>
        ))}
      </div>
      <div className="pw-plate">
        <span>seat 12A · window</span>
        <span className="pw-now" aria-live="polite">now passing: <b key={now.caption}>{now.caption} ’{String(now.year).slice(2)}</b></span>
        <span>altitude 35,000 ft</span>
      </div>
    </div>
  )
}
