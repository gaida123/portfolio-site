import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { about } from '../content'
import { useFocus } from '../focus-context'
import { rich } from '../ui'

export default function About() {
  const { focusProps } = useFocus()
  return (
    <>
      <div className="about-photo">
        <img src="/assets/about-portrait.jpg" alt={about.photoAlt} />
      </div>
      <div className="frame sub about">
        <h1 className="sr-only">{about.label}</h1>
        <div className="about-bio">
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
