import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { projects } from '../content'
import { useFocus } from '../focus-context'
import { peekProjectSlug, takeProjectSlug } from '../project-return'

export default function Projects() {
  const { desktop, focusProps, focusedId, keys, mode } = useFocus()
  const items = projects.items
  const n = items.length
  // Coming back from a detail page lands on that project's slide.
  // Search can also send you to a slide, by slug or name, even when you are already here.
  const location = useLocation()
  const wanted = () => {
    const from = location.state?.slug ?? peekProjectSlug()
    return from ? items.findIndex((p) => p.slug === from || p.name === from) : -1
  }
  const [index, setIndex] = useState(() => Math.max(0, wanted()))
  const [instant, setInstant] = useState(false)
  // Last step direction: with an even count the card opposite the centre could sit on either side.
  const [dir, setDir] = useState(1)
  // One frame where a card wrapping into view is parked just offscreen, so it slides in instead of popping.
  const [staging, setStaging] = useState(false)
  const carousel = useRef<HTMLDivElement>(null)
  const active = useRef<HTMLDivElement>(null)
  const prev = useRef({ index, dir })
  const indexRef = useRef(index)

  const slot = (i: number, at: number, d: number) => {
    let offset = (((i - at) % n) + n) % n
    if (offset > n / 2 || (offset === n / 2 && d > 0)) offset -= n // the leaving card exits on its own side
    return offset
  }

  const go = (to: number) => {
    const next = ((to % n) + n) % n
    const step = Math.abs(next - index)
    // Neighbours glide. A jump across several slides (the dots) cuts instead, because cards
    // that wrap around the loop would otherwise slide across the screen.
    const cut = step > 1 && step < n - 1
    setInstant(cut)
    if (!cut && step) {
      setDir(next === (index + 1) % n ? 1 : -1)
      setStaging(true)
    }
    setIndex(next)
  }
  const goRef = useRef(go)
  goRef.current = go

  useEffect(() => {
    prev.current = { index, dir }
    indexRef.current = index
  }, [index, dir])

  // Flush the parked position to style before moving the card on, so the browser animates from there.
  useLayoutEffect(() => {
    if (!staging) return
    carousel.current?.getBoundingClientRect()
    setStaging(false)
  }, [staging])

  // While the slide has the focus, ←/→ change the slide instead of moving focus.
  useEffect(() => {
    keys.current = (dir) => {
      if (focusedId !== 'slide' || (dir !== 'left' && dir !== 'right')) return false
      go(index + (dir === 'right' ? 1 : -1))
      return true
    }
    return () => {
      keys.current = null
    }
  })

  // Pointer mode: wheel / trackpad steps the carousel. Controller mode keeps arrows only.
  useEffect(() => {
    if (!desktop || mode !== 'pointer') return
    let coolUntil = 0
    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
      if (Math.abs(delta) < 8) return
      e.preventDefault()
      const now = performance.now()
      if (now < coolUntil) return
      coolUntil = now + 600
      goRef.current(indexRef.current + (delta > 0 ? 1 : -1))
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [desktop, mode])

  useEffect(() => {
    const i = wanted()
    if (i >= 0) {
      takeProjectSlug()
      setInstant(true)
      setIndex(i)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key])

  // Keep DOM focus on whichever card is now in the centre.
  useEffect(() => {
    if (document.activeElement?.classList.contains('slide')) active.current?.focus({ preventScroll: true })
  }, [index])

  return (
    <>
      <div className="frame sub projects">
        <h1 className="sr-only">{projects.label}</h1>
        <div className="carousel-controls">
          <div className="dots" aria-hidden="true">
            {items.map((p, i) => (
              <button key={p.name} tabIndex={-1} onClick={() => go(i)}>
                <img src={i === index ? '/assets/dot-active.svg' : '/assets/dot.svg'} alt="" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Every card sits in the centre slot and is shifted by its distance from the current one,
          so the loop needs no cloned cards and the focus ring never has to move. */}
      <div ref={carousel} className={`carousel${instant ? ' instant' : ''}`}>
        {items.map((p, i) => {
          const target = slot(i, index, dir)
          // A card that wraps around the loop never crosses the screen: it snaps while offscreen.
          const jump = Math.abs(target - slot(i, prev.current.index, prev.current.dir)) > 1
          const offset = staging && jump && Math.abs(target) <= 1 ? Math.sign(target) * 2 : target
          const on = i === index
          // Below 1280px the cards are a plain stacked list, so every card is live.
          const live = on || !desktop
          return (
            <div
              key={p.name}
              className={`slide${Math.abs(target) <= 1 ? ' near' : ''}${jump && (staging || Math.abs(target) > 1) ? ' snap' : ''}`}
              style={{ '--offset': offset } as CSSProperties}
              // Clicking a neighbour brings it to the centre. Only "Read more" opens the link.
              {...(!live && { 'aria-hidden': true, onClick: () => go(i) })}
              {...(on && desktop && { ref: active, 'data-focus-default': '', ...focusProps('slide') })}
            >
              <div className="slide-text">
                <h2>{p.name}</h2>
                <p className="slide-meta">{p.meta}</p>
                <p className="slide-summary">{p.summary}</p>
                <p className="slide-tags">{p.tags}</p>
                <div className="slide-actions">
                  {p.slug && (
                    <Link
                      className="btn"
                      to={`/projects/${p.slug}`}
                      // On desktop the card holds the focus and Enter / A presses this button.
                      tabIndex={desktop ? -1 : undefined}
                      onClick={(e) => !live && e.preventDefault()}
                    >
                      {projects.readMore}
                    </Link>
                  )}
                  {p.demo && (
                    <a
                      className="btn"
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={desktop ? -1 : undefined}
                      onClick={(e) => !live && e.preventDefault()}
                    >
                      {projects.tryDemo}
                    </a>
                  )}
                </div>
              </div>
              <div className={`slide-panel${p.image ? '' : ' slide-panel-empty'}`} aria-hidden="true">
                {p.image ? (
                  <img
                    src={p.image.src}
                    alt=""
                    style={{ width: p.image.width, height: p.image.height, left: p.image.left }}
                  />
                ) : null}
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
