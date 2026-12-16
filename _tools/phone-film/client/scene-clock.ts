// A file of the tool phone-film: the clock of a scene (types/routing.ts, types/fork.ts). It starts from the beginning when the scene comes
// before the eyes, stands still while nobody looks, and writes styles straight into the DOM — React draws a scene once (node step 980).
import { useLayoutEffect, useRef, type RefObject } from "react"

/**
 * @param draw puts the scene into its state at `t`
 * @param at a frozen moment — a still; without it the scene runs and loops
 * @param still the moment shown to a person who asked for no motion
 */
export function useSceneClock({ box, total, still, at, draw }: { box: RefObject<HTMLElement | null>; total: number; still: number; at?: number; draw: (t: number) => void }) {
  const latest = useRef(draw)
  useLayoutEffect(() => { latest.current = draw })
  useLayoutEffect(() => {
    const quiet = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (at !== undefined || quiet) { latest.current(at ?? still); return }
    let seen = false
    let t = 0
    let last = performance.now()
    let raf = 0
    const frame = (now: number) => {
      const dt = Math.min(now - last, 1000)
      last = now
      if (!document.hidden) { t = (t + dt) % total; latest.current(t) }
      if (seen) raf = requestAnimationFrame(frame)
    }
    latest.current(0)
    const io = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= 0.35 && !seen) { seen = true; last = performance.now(); raf = requestAnimationFrame(frame) }
      if (e.intersectionRatio < 0.05 && seen) { seen = false; cancelAnimationFrame(raf); t = 0 }
    }, { threshold: [0, 0.05, 0.35] })
    if (box.current) io.observe(box.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [box, total, still, at])
}

/** The scene is drawn in its own measure and shrinks with the room it is given. */
export function useSceneScale(box: RefObject<HTMLElement | null>, width: number, height: number) {
  useLayoutEffect(() => {
    const el = box.current
    const inner = el?.firstElementChild as HTMLElement | null
    if (!el || !inner) return
    const fit = () => {
      const k = Math.min(1, el.clientWidth / width)
      inner.style.transform = `scale(${k})`
      el.style.height = `${Math.round(height * k)}px`
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [box, width, height])
}

/** The scene's layers by their names (`data-p`), looked up once. */
export function layersOf(root: HTMLElement | null) {
  const map = new Map<string, HTMLElement & SVGElement>()
  root?.querySelectorAll<HTMLElement & SVGElement>("[data-p]").forEach((e) => map.set(e.dataset.p ?? "", e))
  return (name: string) => map.get(name) ?? null
}
