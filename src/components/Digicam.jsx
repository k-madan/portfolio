import { useEffect, useRef, useState } from 'react'
import { Polaroid } from './effects'

// A point-and-shoot you can flip through. The shutter "prints" the photo on screen
// as a polaroid that drops onto the table next to the camera.

const stamp = (t) => t.date || `’${String(t.year).slice(2)}`
const SEED = [
  { idx: 2, x: 8, y: 6, tilt: -5 },
  { idx: 1, x: 46, y: 30, tilt: 4 },
]

export default function Digicam({ trips }) {
  const [i, setI] = useState(0)
  const [grid, setGrid] = useState(false)
  const [zoom, setZoom] = useState(false)
  const [hud, setHud] = useState(true)
  const [flash, setFlash] = useState(0)
  const [prints, setPrints] = useState(() => SEED.map((p, k) => ({ ...p, id: `seed${k}` })))
  const [dir, setDir] = useState(1)
  const swipe = useRef(null)
  const n = trips.length
  const t = trips[i]

  const go = (d) => { setDir(d); setZoom(false); setI((v) => (v + d + n) % n) }
  const pick = (k) => { setDir(k > i ? 1 : -1); setI(k); setGrid(false) }
  const shoot = () => {
    if (grid) { setGrid(false); return }
    setFlash((f) => f + 1)
    setPrints((ps) => [...ps.slice(-5), {
      id: `p${Date.now()}`, idx: i,
      x: 4 + Math.random() * 46, y: 2 + Math.random() * 38, tilt: Math.round(Math.random() * 14 - 7),
    }])
  }
  const onKey = (e) => {
    const k = { ArrowLeft: () => go(-1), ArrowRight: () => go(1), ArrowUp: () => go(-1), ArrowDown: () => go(1), Enter: shoot, ' ': shoot }[e.key]
    if (k) { e.preventDefault(); k() }
  }

  // preload so flipping never shows a blank screen
  useEffect(() => { trips.forEach((x) => { const im = new Image(); im.src = x.src }) }, [trips])

  return (
    <div className="cam-wrap">
      <div className="cam" tabIndex={0} onKeyDown={onKey} aria-label="Digital camera. Use the arrow keys to flip through photos and Enter to print one.">
        <div className="cam-top" aria-hidden="true">
          <span className="cam-power" />
          <span className="cam-dial"><i /></span>
        </div>
        <button className="cam-shutter" onClick={shoot} aria-label="Press the shutter to print this photo" data-cursor="Print it" />
        <div className="cam-body">
          <div className="cam-lcd">
            <div className={`cam-screen${zoom ? ' zoom' : ''}`}
              onPointerDown={(e) => { swipe.current = e.clientX }}
              onPointerUp={(e) => { const dx = e.clientX - (swipe.current ?? e.clientX); swipe.current = null; if (!grid && Math.abs(dx) > 30) go(dx < 0 ? 1 : -1) }}>
              {grid ? (
                <div className="cam-grid">
                  {trips.map((x, k) => (
                    <button key={x.src} className={k === i ? 'on' : ''} onClick={() => pick(k)} aria-label={`Show ${x.caption}`}>
                      <img src={x.src} alt="" />
                    </button>
                  ))}
                </div>
              ) : (
                <img key={t.src} className={`cam-shot from-${dir > 0 ? 'r' : 'l'}`} src={t.src} alt={t.alt || `Photo of ${t.caption}`} draggable="false" />
              )}
              {hud && !grid && (
                <div className="cam-hud" aria-hidden="true">
                  <span className="tl">▶ 100-{String(i + 1).padStart(4, '0')}</span>
                  <span className="tr"><i className="bat" /></span>
                  <span className="bl">{t.caption}</span>
                  <span className="br">{stamp(t)}</span>
                </div>
              )}
              {flash > 0 && <i key={flash} className="cam-flash" />}
            </div>
          </div>
          <div className="cam-ctrl">
            <div className="cam-zoom">
              <button onClick={() => { setGrid(true); setZoom(false) }} aria-label="Zoom out to see every photo" data-cursor="All photos">W</button>
              <button onClick={() => (grid ? setGrid(false) : setZoom((z) => !z))} aria-label="Zoom in" data-cursor="Zoom">T</button>
            </div>
            <span className={`cam-led${flash ? ' blink' : ''}`} key={`led${flash}`} aria-hidden="true" />
            <div className="cam-pad">
              <button className="u" onClick={() => go(-1)} aria-label="Previous photo">▲</button>
              <button className="l" onClick={() => go(-1)} aria-label="Previous photo">◀</button>
              <button className="ok" onClick={shoot} aria-label="Print this photo" data-cursor="Print it">OK</button>
              <button className="r" onClick={() => go(1)} aria-label="Next photo">▶</button>
              <button className="d" onClick={() => go(1)} aria-label="Next photo">▼</button>
            </div>
            <div className="cam-btns">
              <button onClick={() => setHud((h) => !h)} aria-label="Toggle the screen info">DISP</button>
              <button onClick={() => setGrid((g) => !g)} aria-label="Show every photo">MENU</button>
            </div>
          </div>
        </div>
        <div className="cam-brand" aria-hidden="true"><b>KM</b> DIGITAL <span>12.1 MEGA PIXELS</span></div>
      </div>

      <div className="cam-table">
        <p className="cam-hint">Press the shutter to print a photo. Drag the prints around.</p>
        {prints.map((p) => {
          const x = trips[p.idx]
          return (
            <div key={p.id} className="cam-print" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
              <Polaroid src={x.src} alt={x.alt || `Photo of ${x.caption}`} caption={x.caption} year={x.year} tilt={p.tilt} tape={false}
                style={{ '--ratio': x.wide ? '4 / 3' : '4 / 5', '--w': x.wide ? '220px' : '165px' }} />
            </div>
          )
        })}
      </div>
    </div>
  )
}
