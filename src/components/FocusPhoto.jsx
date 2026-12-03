import { useEffect, useRef } from 'react'

// A portrait seen through a digicam's autofocus box. The photo is soft and grey;
// inside the box it is sharp and in colour. The box eases after the pointer and
// settles back on the face when the pointer leaves.

const HOME = { x: 0.53, y: 0.47 } // box centre at rest, as a share of the frame
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function FocusPhoto({ src, alt }) {
  const box = useRef()
  useEffect(() => {
    const el = box.current
    let tx = HOME.x, ty = HOME.y, x = tx, y = ty, raf = 0, still = 0
    const paint = () => {
      el.style.setProperty('--fx', x.toFixed(4)); el.style.setProperty('--fy', y.toFixed(4))
    }
    const tick = () => {
      raf = 0
      x += (tx - x) * 0.12; y += (ty - y) * 0.12
      paint()
      const moving = Math.abs(tx - x) + Math.abs(ty - y) > 0.001
      // "AF" locks (turns green) once the box has settled for a moment
      if (moving) { still = 0; el.dataset.lock = '' } else if (++still > 12) el.dataset.lock = '1'
      if (moving || still <= 12) raf = requestAnimationFrame(tick)
    }
    const go = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
      ty = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))
      go()
    }
    const leave = () => { tx = HOME.x; ty = HOME.y; go() }
    paint()
    if (reduced()) { el.dataset.lock = '1'; return }
    go()
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf) }
  }, [])

  return (
    <figure className="fp" ref={box} data-cursor="Focus">
      <img className="fp-soft" src={src} alt="" aria-hidden="true" draggable="false" />
      <img className="fp-sharp" src={src} alt={alt} draggable="false" />
      <span className="fp-box" aria-hidden="true"><i className="fp-cross" /><b>AF</b></span>
      <span className="fp-hud" aria-hidden="true"><span>▶ 100-0001</span><span className="fp-date">’26 12 02</span></span>
    </figure>
  )
}
