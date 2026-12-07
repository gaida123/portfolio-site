import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css' // first: page CSS imported by components must come after it
import App from './App'

// The stage is drawn at 1440×900 and scaled to fit the viewport (see .stage in styles.css).
// --gutter is the spare width on each side of the centred 1440 frame, in design pixels.
const fit = () => {
  const scale = Math.min(innerWidth / 1440, innerHeight / 900)
  document.documentElement.style.setProperty('--fit', String(scale))
  document.documentElement.style.setProperty('--gutter', `${(innerWidth / scale - 1440) / 2}px`)
  // Mobile only: shrink the Home capsules (one narrow + one double-width) so they share one row (51 = 2×20px padding + 10px gap + 1px rounding slack).
  // clientWidth, not innerWidth: innerWidth counts the scrollbar, which pushed the second card onto its own row.
  document.documentElement.style.setProperty('--capsule-zoom', String(Math.min(1, (document.documentElement.clientWidth - 51) / (188.229 + 389.958))))
}
fit()
addEventListener('resize', fit)

// Placeholder cards: an image shimmers (styles.css) until it loads; errors count too, so a broken image never shimmers forever.
// Capture phase, because load/error don't bubble.
const markLoaded = (e: Event) => (e.target as HTMLElement).tagName === 'IMG' && (e.target as HTMLElement).setAttribute('data-loaded', '')
addEventListener('load', markLoaded, true)
addEventListener('error', markLoaded, true)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
