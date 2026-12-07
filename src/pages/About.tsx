import { Fragment, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { about } from '../content'
import { useFocus } from '../focus-context'
import { rich } from '../ui'

// The train intro plays once a day: on a repeat visit the page opens on the finished scene.
const SEEN_KEY = 'about-intro-seen'
const DAY = 24 * 60 * 60 * 1000

export default function About() {
  const { focusProps } = useFocus()
  const [seen] = useState(() => Date.now() - Number(localStorage.getItem(SEEN_KEY)) < DAY)
  useEffect(() => {
    if (!seen) localStorage.setItem(SEEN_KEY, String(Date.now()))
  }, [seen])
  return (
    <>
      <div className="about-photo">
        <img src="/assets/about-portrait.jpg" alt={about.photoAlt} />
      </div>
      <div className={`frame sub about${seen ? ' about-seen' : ''}`}>
        <h1 className="sr-only">{about.label}</h1>
        <div className="about-bio">
          {/* Experiment, decorative only: a Steam train that runs into a wall */}
          <div className="about-motion" aria-hidden="true">
            <div className="about-track">
              <svg className="about-train" viewBox="0 0 64 32">
                {[0, 1, 2].map((i) => (
                  <circle key={i} className="train-puff" cx="49" cy="4" r="2.5" style={{ animationDelay: `${i * -0.3}s` }} />
                ))}
                <rect x="4" y="6" width="18" height="17" rx="1" />
                <rect x="8" y="9" width="10" height="6" className="train-window" />
                <rect x="20" y="12" width="38" height="11" rx="2" />
                <rect x="46" y="5" width="6" height="8" />
                <polygon points="58,17 63,27 58,27" />
                {[14, 30, 46].map((cx) => (
                  <circle key={cx} className="train-wheel" cx={cx} cy="26" r="4" />
                ))}
              </svg>
              <svg className="about-smoke" viewBox="0 0 30 24">
                <circle cx="9" cy="15" r="7" />
                <circle cx="17" cy="10" r="8" />
                <circle cx="22" cy="16" r="6" />
              </svg>
              <svg className="about-crash" viewBox="-11 -11 22 22">
                {Array.from({ length: 8 }, (_, i) => (
                  <line key={i} x1="0" y1="-4" x2="0" y2="-10" transform={`rotate(${i * 45})`} />
                ))}
              </svg>
            </div>
          </div>
          {about.bio.map((p, i) => (
            <p key={i} className={i === 0 ? 'about-intro' : undefined}>
              {rich(p)}
            </p>
          ))}
          <p>
            {about.sayHi}{' '}
            {about.elsewhere.map((l, i) => (
              <Fragment key={l.label}>
                {i === about.elsewhere.length - 1 ? ', or by ' : i > 0 && ', '}
                <a
                  href={l.href}
                  {...(l.href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
                  {...focusProps(`about:${l.label}`)}
                >
                  {l.label}
                </a>
              </Fragment>
            ))}
            .
          </p>
          <p className="about-more">
            {about.lookAt}{' '}
            {about.pages.map((l, i) => (
              <Fragment key={l.to}>
                {i === about.pages.length - 1 ? ' or my ' : i > 0 && ', '}
                <Link to={l.to} {...focusProps(`about:${l.to}`)}>
                  {l.label}
                </Link>
              </Fragment>
            ))}
            .
          </p>
        </div>
      </div>
    </>
  )
}
