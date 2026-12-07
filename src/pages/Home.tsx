import { Link } from 'react-router-dom'
import { home, site } from '../content'
import { useFocus } from '../focus-context'
import { Title } from '../ui'

const lines = (text: string[]) => text.map((line, i) => [i > 0 && <br key={i} />, line])

// Home card ids are the route they open, so Back can restore focus to the card you came from.
export default function Home() {
  const { focusProps } = useFocus()
  return (
    <>
      <div className="backdrop" aria-hidden="true">
        <img src="/assets/backdrop.jpg" alt="" />
      </div>
      <div className="frame home">
        <h1 className="sr-only">{site.name}</h1>
        <Title as="h2" icon="compass" className="home-explore">
          {home.explore}
        </Title>

        <div className="home-row">
          <Link to="/about" className="card hero" {...focusProps('/about')}>
            <span className="hero-portrait">
              <img src="/assets/portrait.webp" alt="" />
            </span>
            <span className="hero-title">{lines(home.hero.title)}</span>
          </Link>

          <Link to="/projects" className="card capsule capsule-projects" {...focusProps('/projects')}>
            <img className="capsule-cover" src="/assets/home-projects.jpg" alt="" />
            <span className="capsule-title">{lines(home.projects)}</span>
          </Link>

          {/* Work and Leadership share one wide card; it opens the combined Experience page */}
          <Link to="/experience" className="card capsule capsule-experience capsule-wide" {...focusProps('/experience')}>
            <img className="capsule-cover" src="/assets/home-community.png" alt="" />
            <span className="capsule-title">{lines(home.experience)}</span>
          </Link>
        </div>

        <Title as="h2" icon="book" className="home-explore">
          {home.readingLabel}
        </Title>
        <ul className="rail">
          {home.reading.map((r) => (
            <li key={r.href}>
              <a
                className="card reading"
                href={r.href}
                target="_blank"
                rel="noreferrer"
                {...focusProps(r.href)}
              >
                <span className="reading-title">{r.title}</span>
                <span className="rail-source">{r.source}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
