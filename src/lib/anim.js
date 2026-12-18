import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

export { gsap, ScrollTrigger }

export const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Only devices with a real mouse get the magnetic buttons. */
export const canHover = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

/* Where a section should land under the fixed header. */
export const topOffset = () => (window.matchMedia('(min-width: 1024px)').matches ? 78 : 0)

export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  const y = Math.max(0, el.offsetTop - topOffset())
  gsap.to(window, { duration: 0.85, ease: 'power2.inOut', scrollTo: { y, autoKill: true } })
}

export function attachMagnetic(elements) {
  if (!canHover() || prefersReduced()) return () => {}
  const cleanups = []
  elements.forEach((el) => {
    const strength = Number(el.dataset.magnetic) || 7
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2)
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2)
      gsap.to(el, { x: dx * strength, y: dy * strength * 0.6, duration: 0.45, ease: 'power2.out' })
    }
    const reset = () => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' })
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', reset)
    cleanups.push(() => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', reset)
      gsap.set(el, { x: 0, y: 0 })
    })
  })
  return () => cleanups.forEach((fn) => fn())
}
