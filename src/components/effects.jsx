import { useEffect, useRef, useState } from 'react'

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/* Run a rAF loop only while `el` is on screen. `step` returns false to idle. */
function onScreenLoop(el, step, margin = '100px') {
  let raf = 0, vis = false
  const tick = () => { raf = 0; if (vis && step() !== false) raf = requestAnimationFrame(tick) }
  const wake = () => { if (vis && !raf) raf = requestAnimationFrame(tick) }
  const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; wake() }, { rootMargin: margin })
  io.observe(el)
  return { wake, stop: () => { io.disconnect(); cancelAnimationFrame(raf) } }
}

/* ─────────────────────────────────────────────────────────────
   GLOW — two soft, blurred sky-blue glows ease after the pointer.
   Pure CSS transforms (GPU). The loop sleeps once the hero is
   scrolled away, so it never competes with scrolling.
   ───────────────────────────────────────────────────────────── */
export function useGlow(stageRef) {
  useEffect(() => {
    const stage = stageRef.current
    const [a, b] = stage.querySelectorAll('.glow')
    let t = 0, idle = 999, W = 0, H = 0, top = 0
    const measure = () => { const r = stage.getBoundingClientRect(); W = r.width; H = r.height; top = r.top + scrollY }
    measure()
    const target = { x: W * 0.62, y: H * 0.45 }
    const pa = { ...target }, pb = { ...target }
    const move = (e) => {
      const y = e.clientY + scrollY - top
      if (y < 0 || y > H) return
      target.x = e.clientX; target.y = y; idle = 0; loop.wake()
    }
    const put = () => {
      a.style.transform = `translate3d(${pa.x.toFixed(1)}px, ${pa.y.toFixed(1)}px, 0) translate(-50%, -50%)`
      b.style.transform = `translate3d(${pb.x.toFixed(1)}px, ${pb.y.toFixed(1)}px, 0) translate(-50%, -50%)`
    }
    if (reduced()) { put(); return }
    const loop = onScreenLoop(stage, () => {
      t += 0.004; idle++
      if (idle > 120) { target.x = W * (0.6 + 0.18 * Math.sin(t * 1.3)); target.y = H * (0.45 + 0.12 * Math.sin(t * 2.1)) }
      pa.x += (target.x - pa.x) * 0.06; pa.y += (target.y - pa.y) * 0.06
      pb.x += (target.x - pb.x) * 0.025; pb.y += (target.y - pb.y) * 0.025
      put()
    })
    addEventListener('pointermove', move, { passive: true }); addEventListener('resize', measure)
    return () => { loop.stop(); removeEventListener('pointermove', move); removeEventListener('resize', measure) }
  }, [stageRef])
}

/* ─────────────────────────────────────────────────────────────
   STACK TYPE — each letter is a column of copies. Columns near
   the pointer drain to one line; far columns fill back up.
   Writes straight to the DOM (no React re-render per frame) and
   only runs while the section is on screen.
   ───────────────────────────────────────────────────────────── */
export function StackType({ text = 'DESIGN × BUILD', rows = 7 }) {
  const ref = useRef()
  useEffect(() => {
    const el = ref.current
    const cols = [...el.querySelectorAll(':scope > .col')]
    const cells = cols.map((c) => [...c.children].slice(1))
    let cx = [], target = null, t = 0, last = []
    const cur = cols.map(() => rows)
    const measure = () => { cx = cols.map((c) => { const r = c.getBoundingClientRect(); return r.left + r.width / 2 }) }
    measure()
    const move = (e) => {
      const r = el.getBoundingClientRect()
      target = e.clientY > r.top - 200 && e.clientY < r.bottom + 200 ? e.clientX : null
    }
    const draw = () => {
      cols.forEach((_, i) => {
        const v = Math.round(cur[i] * 20) / 20
        if (v === last[i]) return
        last[i] = v
        cells[i].forEach((cell, r) => {
          const vis = Math.max(0, Math.min(1, v - (r + 1)))
          cell.style.height = `${(0.42 * vis).toFixed(3)}em`; cell.style.opacity = vis.toFixed(2)
        })
      })
    }
    if (reduced()) { draw(); return }
    const loop = onScreenLoop(el, () => {
      t += 0.02
      const x = target ?? innerWidth * (0.5 + 0.42 * Math.sin(t))
      cx.forEach((c, i) => {
        const d = Math.abs(c - x) / (innerWidth * 0.22)
        cur[i] += (1 + (rows - 1) * Math.min(1, d * d) - cur[i]) * 0.12
      })
      draw()
    })
    addEventListener('pointermove', move, { passive: true }); addEventListener('resize', measure)
    return () => { loop.stop(); removeEventListener('pointermove', move); removeEventListener('resize', measure) }
  }, [text, rows])
  return (
    <div className="stack" ref={ref} aria-label={text} role="img">
      {[...text].map((ch, i) =>
        ch === ' ' ? <span className="space" key={i} /> : (
          <span className="col" key={i}>
            {Array.from({ length: rows }).map((_, r) => (
              <span key={r} style={{ height: r === 0 ? '0.78em' : '0.42em' }}>
                <b style={r === 0 ? { transform: 'none' } : null}>{ch}</b>
              </span>
            ))}
          </span>
        )
      )}
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   STICKERS — throwable, draggable cards
   ───────────────────────────────────────────────────────────── */
export function Playground({ items }) {
  const ref = useRef()
  const [z, setZ] = useState(1)
  useEffect(() => {
    const box = ref.current
    const els = [...box.querySelectorAll('.sticker')]
    const W = box.clientWidth, H = box.clientHeight
    const state = els.map((el, i) => {
      const s = { el, x: 0, y: 0, vx: 0, vy: 0, r: (Math.random() - 0.5) * 16, drag: false }
      const cols = Math.ceil(els.length / 2)
      s.x = ((i % cols) + 0.5) * (W / cols) - el.offsetWidth / 2 + (Math.random() - 0.5) * 40
      s.y = (i < cols ? 0.28 : 0.68) * H - el.offsetHeight / 2 + (Math.random() - 0.5) * 30
      return s
    })
    let top = 10, W2 = box.clientWidth, H2 = box.clientHeight
    const resize = () => { W2 = box.clientWidth; H2 = box.clientHeight; loop.wake() }
    const step = () => {
      const W = W2, H = H2
      let moving = false
      state.forEach((s) => {
        if (s.drag || Math.abs(s.vx) + Math.abs(s.vy) > 0.05 || !s.placed) moving = true
        s.placed = true
        if (!s.drag) {
          s.x += s.vx; s.y += s.vy; s.vx *= 0.92; s.vy *= 0.92
          const mw = W - s.el.offsetWidth, mh = H - s.el.offsetHeight
          if (s.x < 0) { s.x = 0; s.vx *= -0.6 } if (s.x > mw) { s.x = mw; s.vx *= -0.6 }
          if (s.y < 0) { s.y = 0; s.vy *= -0.6 } if (s.y > mh) { s.y = mh; s.vy *= -0.6 }
        }
        s.el.style.transform = `translate(${s.x}px, ${s.y}px) rotate(${s.r + s.vx * 0.6}deg)`
      })
      return moving
    }
    const loop = onScreenLoop(box, step)
    addEventListener('resize', resize)
    const offs = state.map((s) => {
      let lx, ly
      const down = (e) => {
        s.drag = true; s.el.classList.add('drag'); s.el.style.zIndex = ++top; setZ(top)
        lx = e.clientX; ly = e.clientY; s.el.setPointerCapture(e.pointerId); loop.wake()
      }
      const move = (e) => {
        if (!s.drag) return
        s.vx = e.clientX - lx; s.vy = e.clientY - ly
        s.x += s.vx; s.y += s.vy; lx = e.clientX; ly = e.clientY
      }
      const up = () => { s.drag = false; s.el.classList.remove('drag') }
      s.el.addEventListener('pointerdown', down); s.el.addEventListener('pointermove', move); s.el.addEventListener('pointerup', up)
      return () => { s.el.removeEventListener('pointerdown', down); s.el.removeEventListener('pointermove', move); s.el.removeEventListener('pointerup', up) }
    })
    return () => { loop.stop(); removeEventListener('resize', resize); offs.forEach((f) => f()) }
  }, [items])
  return (
    <div className="playground" ref={ref} data-z={z}>
      {items.map((it, i) =>
        it.src ? (
          <div className="sticker photo" key={i} data-cursor="Drag"><img src={it.src} alt="" draggable="false" />{it.caption}</div>
        ) : (
          <div className="sticker" key={i} style={{ background: it.bg, color: it.fg || '#fff' }} data-cursor="Drag">{it.label}</div>
        )
      )}
      <span className="play-hint">↖ Drag & throw my toolbox around</span>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   NAME — letters near the pointer lift, lean toward it and tint
   sky blue. Each letter eases on its own, so the motion ripples.
   Click a letter to make it hop.
   ───────────────────────────────────────────────────────────── */
export function useNameField(ref) {
  useEffect(() => {
    const root = ref.current
    const letters = [...root.querySelectorAll('.ltr')]
    const state = letters.map(() => ({ p: 0, tx: 0, v: 0 }))
    let mx = -9999, my = -9999, raf
    const move = (e) => { mx = e.clientX; my = e.clientY }
    const leave = () => { mx = my = -9999 }
    addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    const hop = (e) => { const i = letters.indexOf(e.target.closest('.ltr')); if (i > -1) state[i].v = -1.6 }
    root.addEventListener('click', hop)

    const loop = () => {
      const R = Math.max(200, root.getBoundingClientRect().height * 0.7)
      letters.forEach((el, i) => {
        const r = el.getBoundingClientRect()
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2
        const d = Math.hypot(mx - cx, my - cy)
        const target = Math.max(0, 1 - d / R) ** 1.4
        const s = state[i]
        s.p += (target - s.p) * 0.12                                 // ease proximity
        s.tx += ((mx - cx) / R * s.p - s.tx) * 0.12                  // lean toward pointer
        s.v += (0 - s.v) * 0.08                                      // hop decays
        el.style.setProperty('--p', (s.p + Math.abs(s.v) * 0.4).toFixed(3))
        el.style.transform = `translate3d(0, ${(-s.p * 0.16 + s.v * 0.1).toFixed(4)}em, 0) rotate(${(s.tx * 10).toFixed(2)}deg)`
      })
      raf = requestAnimationFrame(loop)
    }
    if (!reduced()) loop()
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); root.removeEventListener('click', hop) }
  }, [ref])
}

export const Letters = ({ text }) => [...text].map((c, i) => <span className="ltr" key={i}>{c}</span>)

/* ─────────────────────────────────────────────────────────────
   TYPER — a block "cursor" sweeps across the name. Each letter
   steps through: hidden → accent block → ink block → outline →
   accent text → normal. Plays on load, replays on hover.
   ───────────────────────────────────────────────────────────── */
const STAGES = [['t-hide', 0], ['t-accent-block', 70], ['t-ink-block', 150], ['t-outline', 250], ['t-accent', 360], ['', 470]]
const T_CLASSES = STAGES.map((s) => s[0]).filter(Boolean)

export function useTyper(ref) {
  useEffect(() => {
    const root = ref.current
    const chars = [...root.querySelectorAll('.ltr')]
    let raf, start = 0, running = false, last = 0
    const step = 42 // ms between letters

    const set = (el, cls) => { T_CLASSES.forEach((c) => el.classList.toggle(c, c === cls)) }
    const frame = (now) => {
      const t = now - start
      let done = true
      chars.forEach((el, i) => {
        const local = t - i * step
        let cls = 't-hide'
        for (const [c, at] of STAGES) if (local >= at) cls = c
        if (local < 0) cls = 't-hide'
        set(el, cls)
        if (cls !== '') done = false
      })
      if (done) { running = false; last = now; return }
      raf = requestAnimationFrame(frame)
    }
    const play = () => {
      if (running || reduced()) return
      running = true; start = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const hover = () => { if (performance.now() - last > 900) play() }

    if (reduced()) chars.forEach((el) => set(el, ''))
    else { chars.forEach((el) => set(el, 't-hide')); const id = setTimeout(play, 350); root.addEventListener('pointerenter', hover)
      return () => { clearTimeout(id); cancelAnimationFrame(raf); root.removeEventListener('pointerenter', hover) } }
  }, [ref])
}

/* ─────────────────────────────────────────────────────────────
   HOVER PREVIEW — hovering an element with data-preview="<img>"
   shows a floating card that trails the cursor and tilts with
   its speed.
   ───────────────────────────────────────────────────────────── */
export function HoverPreview({ scope }) {
  const card = useRef(), img = useRef()
  useEffect(() => {
    const root = scope.current, el = card.current
    let raf, on = false, tx = 0, ty = 0, x = 0, y = 0, rot = 0
    const move = (e) => { tx = e.clientX; ty = e.clientY; if (on) wake() }
    const enter = (e) => {
      const t = e.target.closest('[data-preview]'); if (!t) return
      img.current.src = t.dataset.preview
      el.style.setProperty('--tint', t.dataset.tint || 'var(--paper-2)')
      if (!on) { x = e.clientX; y = e.clientY }
      on = true; el.classList.add('on'); wake()
    }
    const leave = (e) => { if (e.target.closest('[data-preview]')) { on = false; el.classList.remove('on') } }
    root.addEventListener('pointerover', enter); root.addEventListener('pointerout', leave)
    addEventListener('pointermove', move, { passive: true })
    const loop = () => {
      const dx = tx - x
      x += dx * 0.14; y += (ty - y) * 0.14
      rot += (Math.max(-12, Math.min(12, dx * 0.12)) - rot) * 0.15
      el.style.transform = `translate3d(${x + 28}px, ${y - 230}px, 0) rotate(${rot.toFixed(2)}deg)`
      raf = on || Math.abs(dx) + Math.abs(rot) > 0.3 ? requestAnimationFrame(loop) : 0
    }
    const wake = () => { if (!raf) raf = requestAnimationFrame(loop) }
    return () => { cancelAnimationFrame(raf); root.removeEventListener('pointerover', enter); root.removeEventListener('pointerout', leave); removeEventListener('pointermove', move) }
  }, [scope])
  return <div className="hover-preview" ref={card} aria-hidden="true"><img ref={img} alt="" /></div>
}

/* ─────────────────────────────────────────────────────────────
   DEVICE — Apple-style 3D mockups that walk you through the product.
   phones: a fan of up to three phones. On hover the lead phone steps
   forward and pages through the tour screens.
   laptop: a lid that swings open on reveal. On hover the screen zooms
   in, scrolls long pages and slides between the others.
   A small bar shows where you are in the tour.
   ───────────────────────────────────────────────────────────── */
const stepMs = (s) => (s.scroll ? 6200 : 2600)

function TourBar({ tour, step, tick }) {
  if (!tour || (tour.length < 2 && !tour[0].label)) return null
  return (
    <div className="tour-bar" aria-hidden="true">
      <span className="segs">{tour.map((s, i) => (
        <i key={i === step ? `on${tick}` : i} className={i < step ? 'done' : i === step ? 'on' : ''} style={i === step ? { '--t': `${stepMs(s)}ms` } : null} />
      ))}</span>
      {tour[step].label && <span className="lbl" key={tick}>{tour[step].label}</span>}
    </div>
  )
}

function Slides({ tour, step }) {
  return (
    <div className="tour">
      {tour.map((s, i) => {
        const cls = `sl${i === step ? ' on' : i < step ? ' past' : ''}`
        return s.scroll
          ? <div key={s.src} className={`${cls} scroll`} style={{ backgroundImage: `url(${s.src})`, '--pan': `${stepMs(s) - 900}ms` }} />
          : <img key={s.src} src={s.src} alt="" loading="lazy" draggable="false" className={cls} />
      })}
    </div>
  )
}

export function Device({ d, alt = '', hover, auto = false }) {
  const ref = useRef()
  const [shown, setShown] = useState(false)
  const [play, setPlay] = useState(false)
  const [tick, setTick] = useState(0)
  const tour = d.tour || (d.kind === 'laptop' ? [{ src: d.screen }] : null)
  const step = tour ? tick % tour.length : 0

  useEffect(() => {
    const el = ref.current
    if (reduced()) { setShown(true); return }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setShown(true)
      if (auto) setPlay(e.isIntersecting)
    }, { threshold: 0.25 })
    io.observe(el)
    const zone = (hover && el.closest(hover)) || el.parentElement
    const enter = () => { if (!auto) setPlay(true) }
    const out = () => { if (!auto) { setPlay(false); setTick(0) } }
    zone.addEventListener('pointerenter', enter); zone.addEventListener('pointerleave', out)
    zone.addEventListener('focusin', enter); zone.addEventListener('focusout', out)
    const offs = () => { io.disconnect(); zone.removeEventListener('pointerenter', enter); zone.removeEventListener('pointerleave', out); zone.removeEventListener('focusin', enter); zone.removeEventListener('focusout', out) }
    if (d.kind === 'laptop') return offs

    let tx = 0, ty = 0, x = 0, y = 0, raf = 0
    const frame = () => {
      x += (tx - x) * 0.08; y += (ty - y) * 0.08
      el.style.setProperty('--ry', `${(x * 14).toFixed(2)}deg`)
      el.style.setProperty('--rx', `${(-y * 9).toFixed(2)}deg`)
      el.style.setProperty('--sx', `${(50 + x * 60).toFixed(1)}%`)
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(frame) : 0
    }
    const go = () => { if (!raf) raf = requestAnimationFrame(frame) }
    const move = (e) => {
      const r = zone.getBoundingClientRect()
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ty = ((e.clientY - r.top) / r.height - 0.5) * 2; go()
    }
    const leave = () => { tx = 0; ty = 0; go() }
    zone.addEventListener('pointermove', move); zone.addEventListener('pointerleave', leave)
    return () => { offs(); cancelAnimationFrame(raf); zone.removeEventListener('pointermove', move); zone.removeEventListener('pointerleave', leave) }
  }, [hover, d.kind, auto])

  // advance the tour while playing
  useEffect(() => {
    if (!play || !tour || !shown) return
    const id = setTimeout(() => setTick((t) => t + 1), stepMs(tour[step]))
    return () => clearTimeout(id)
  }, [play, tick, shown])

  const cls = `${shown ? ' in' : ''}${play && shown ? ' play' : ''}`

  if (d.kind === 'laptop') return (
    <div className={`dev dev-laptop${cls}`} ref={ref} role="img" aria-label={alt}>
      <div className="dev-stage">
        <div className="lid"><div className="bezel"><Slides tour={tour} step={step} /><i className="notch" /><i className="sheen" /></div></div>
        <div className="base"><i className="lip" /></div>
      </div>

    </div>
  )
  const s = d.screens
  const order = s.length === 3 ? ['l', 'c', 'r'] : s.length === 2 ? ['l', 'r'] : ['c']
  const imgs = s.length === 3 ? [s[1], s[0], s[2]] : s
  const lead = s.length === 2 ? 1 : s.length === 3 ? 1 : 0
  return (
    <div className={`dev dev-phones n${s.length}${cls}`} ref={ref} role="img" aria-label={alt}>
      <div className="dev-stage">
        {imgs.map((src, i) => (
          <div className={`dphone p-${order[i]}${tour && i === lead ? ' lead' : ''}`} key={src}>
            <div className="scr">{tour && i === lead ? <Slides tour={tour} step={step} /> : <img src={src} alt="" loading="lazy" />}<i className="sheen" /></div>
          </div>
        ))}
      </div>

    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   VIEWFINDER — a digicam overlay for photos: corner brackets,
   a blinking REC dot, battery and an orange date stamp.
   ───────────────────────────────────────────────────────────── */
export function Viewfinder({ year }) {
  return (
    <span className="vf" aria-hidden="true">
      <i className="c tl" /><i className="c tr" /><i className="c bl" /><i className="c br" />
      <span className="rec"><b />REC</span>
      <span className="bat"><b /><b /><b /></span>
      {year && <span className="stamp">’{String(year).slice(2)}</span>}
    </span>
  )
}

/* ─────────────────────────────────────────────────────────────
   SCRAPBOOK — taped polaroids you can drag around. Hovering one
   frames it in a digicam viewfinder; picking it up fires the flash.
   ───────────────────────────────────────────────────────────── */
let polTop = 10
export function Polaroid({ src, alt, caption, year, tilt = -3, tape = true, style }) {
  const ref = useRef()
  useEffect(() => {
    const el = ref.current
    let sx = 0, sy = 0, ox = 0, oy = 0, on = false
    const down = (e) => { el.style.zIndex = ++polTop; el.classList.remove('snap'); void el.offsetWidth; el.classList.add('snap'); on = true; sx = e.clientX - ox; sy = e.clientY - oy; el.setPointerCapture(e.pointerId); el.classList.add('lift') }
    const move = (e) => { if (!on) return; ox = e.clientX - sx; oy = e.clientY - sy; el.style.transform = `translate(${ox}px, ${oy}px)` }
    const up = () => { on = false; el.classList.remove('lift') }
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
    return () => { el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up) }
  }, [])
  return (
    <figure className="polaroid" ref={ref} style={{ '--tilt': `${tilt}deg`, ...style }} data-cursor="Drag me">
      {tape && <span className="tape" />}
      <span className="pol-shot"><img src={src} alt={alt} draggable="false" /><Viewfinder year={year} /><i className="flash" /></span>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
