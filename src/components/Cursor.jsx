import { useEffect, useRef } from 'react'

/* Custom pointer: a clay dot that follows the mouse exactly,
   and a ring that trails a little behind it.
   Desktop pointers only (mouse), off for touch and reduced motion. */
export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine) and (hover: hover)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let stop = () => {}

    const start = () => {
      const dot = dotRef.current
      const ring = ringRef.current
      if (!dot || !ring) return

      let x = window.innerWidth / 2
      let y = window.innerHeight / 2
      let rx = x
      let ry = y
      let visible = false

      const onMove = (e) => {
        x = e.clientX
        y = e.clientY
        if (!visible) {
          visible = true
          rx = x
          ry = y
          dot.style.opacity = '1'
          ring.style.opacity = '1'
        }
      }
      const onOver = (e) => {
        ring.dataset.hot = e.target.closest('a, button, [role="button"]') ? 'true' : 'false'
      }
      const onLeave = () => {
        visible = false
        dot.style.opacity = '0'
        ring.style.opacity = '0'
      }
      const tick = () => {
        rx += (x - rx) * 0.22
        ry += (y - ry) * 0.22
        dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`
        frame = requestAnimationFrame(tick)
      }

      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('pointerover', onOver, { passive: true })
      document.addEventListener('pointerleave', onLeave)
      frame = requestAnimationFrame(tick)
      document.documentElement.dataset.cursor = 'on'

      stop = () => {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerover', onOver)
        document.removeEventListener('pointerleave', onLeave)
        cancelAnimationFrame(frame)
        delete document.documentElement.dataset.cursor
      }
    }

    const decide = () => {
      stop()
      if (fine.matches && !reduced.matches) start()
    }

    decide()
    fine.addEventListener('change', decide)
    reduced.addEventListener('change', decide)
    return () => {
      stop()
      fine.removeEventListener('change', decide)
      reduced.removeEventListener('change', decide)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden="true">
      <span className="cursor__ring" ref={ringRef} data-hot="false" />
      <span className="cursor__dot" ref={dotRef} />
    </div>
  )
}
