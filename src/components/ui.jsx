import { useEffect, useRef, useState, createContext, useContext, useCallback } from 'react'

/* ───── Scroll reveal: any .reveal inside the page fades up when visible ───── */
export function useReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in), .split-line:not(.in)')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}

/* Split a heading into masked lines that slide up */
export function Lines({ lines, delay = 0 }) {
  return lines.map((l, i) => (
    <span className="split-line" key={i}>
      <span style={{ transitionDelay: `${delay + i * 0.08}s` }}>{l}</span>
    </span>
  ))
}

/* ───── Toast ───── */
const ToastCtx = createContext(() => {})
export const useToast = () => useContext(ToastCtx)
export function ToastProvider({ children }) {
  const [msg, setMsg] = useState(null)
  const t = useRef()
  const show = useCallback((m) => {
    setMsg(m); clearTimeout(t.current); t.current = setTimeout(() => setMsg(null), 2200)
  }, [])
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div className={`toast ${msg ? 'on' : ''}`} role="status">✓ {msg}</div>
    </ToastCtx.Provider>
  )
}

export function useCopy() {
  const toast = useToast()
  return (text, label = 'Copied') => {
    navigator.clipboard?.writeText(text).then(() => toast(`${label} — ${text}`), () => toast(text))
  }
}

/* ───── Magnetic wrapper: children drift toward the pointer ───── */
export function Magnetic({ children, strength = 0.3 }) {
  const ref = useRef()
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(pointer: coarse)').matches) return
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const x = e.clientX - (r.left + r.width / 2)
      const y = e.clientY - (r.top + r.height / 2)
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`
    }
    const leave = () => { el.style.transform = '' }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
  }, [strength])
  return <span ref={ref} style={{ display: 'inline-block', transition: 'transform .5s cubic-bezier(.22,1,.36,1)' }}>{children}</span>
}

/* ───── 3D tilt + glare on hover ───── */
export function useTilt(max = 6) {
  const ref = useRef()
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(pointer: coarse)').matches) return
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      el.style.transform = `perspective(1000px) rotateY(${(px - 0.5) * max}deg) rotateX(${(0.5 - py) * max}deg)`
      el.style.setProperty('--gx', `${px * 100}%`)
      el.style.setProperty('--gy', `${py * 100}%`)
    }
    const leave = () => { el.style.transform = '' }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
  }, [max])
  return ref
}

/* ───── Lightbox with zoom + keyboard nav ───── */
const LbCtx = createContext(() => {})
export const useLightbox = () => useContext(LbCtx)
export function LightboxProvider({ children }) {
  const [state, setState] = useState(null) // { items: [{src, title}], i }
  const [zoom, setZoom] = useState(false)
  const [origin, setOrigin] = useState('50% 50%')
  const open = useCallback((items, i = 0) => { setZoom(false); setState({ items, i }) }, [])
  useEffect(() => {
    if (!state) return
    const key = (e) => {
      if (e.key === 'Escape') setState(null)
      if (e.key === 'ArrowRight') { setZoom(false); setState((s) => ({ ...s, i: (s.i + 1) % s.items.length })) }
      if (e.key === 'ArrowLeft') { setZoom(false); setState((s) => ({ ...s, i: (s.i - 1 + s.items.length) % s.items.length })) }
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [state])
  const cur = state?.items[state.i]
  return (
    <LbCtx.Provider value={open}>
      {children}
      {cur && (
        <div className="lb" onClick={() => setState(null)}>
          <img
            src={cur.src} alt={cur.title || ''}
            className={zoom ? 'zoom' : ''}
            style={{ transform: zoom ? 'scale(2.2)' : 'none', transformOrigin: origin }}
            onClick={(e) => {
              e.stopPropagation()
              const r = e.currentTarget.getBoundingClientRect()
              setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`)
              setZoom((z) => !z)
            }}
            onMouseMove={(e) => {
              if (!zoom) return
              const r = e.currentTarget.getBoundingClientRect()
              setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`)
            }}
          />
          {state.items.length > 1 && (
            <>
              <button className="nav-b" style={{ left: 20 }} aria-label="Previous" onClick={(e) => { e.stopPropagation(); setZoom(false); setState((s) => ({ ...s, i: (s.i - 1 + s.items.length) % s.items.length })) }}>←</button>
              <button className="nav-b" style={{ right: 20 }} aria-label="Next" onClick={(e) => { e.stopPropagation(); setZoom(false); setState((s) => ({ ...s, i: (s.i + 1) % s.items.length })) }}>→</button>
            </>
          )}
          <button className="x mono">Close · Esc</button>
          <div className="cap">{cur.title} {state.items.length > 1 && <span className="mono" style={{ marginLeft: 10 }}>{state.i + 1}/{state.items.length}</span>} · click image to zoom</div>
        </div>
      )}
    </LbCtx.Provider>
  )
}
