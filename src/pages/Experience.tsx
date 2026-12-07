import './experience.css'
import { about, community, work } from '../content'

// Only the end of a range: "Dec 2024 – Aug 2025" → "2025", "Oct 2026 — Now" → "Now".
const ending = (dates: string) => dates.match(/(\d{4}|Now)\s*$/)?.[1] ?? dates

// Org logos where a clear official one exists (from each org's own site); the rest get a fitting icon until a logo is added.
const marks: Record<string, string> = {
  'UBC Launch Pad': '/assets/orgs/launchpad.png',
  'UBC Trading Group': '/assets/orgs/tradinggroup.png',
  'Didik Elektronik': '⚡', // electronics shop
  'PT. Asia Garment Internasional': '🏭', // garment factory
  'Gado-Gado Indonesian Student Association of UBC': '/assets/orgs/indonesia.svg', // drawn, since flag emoji don't render on Windows
  'UBC Science Undergraduate Society': '💻',
}

// Work and Leadership side by side as plain lists: name on the left, role · dates on the right.
export default function Experience() {
  const columns = [
    { id: 'work', label: 'Work', rows: work.jobs.map((j) => ({ name: j.company, role: j.role, dates: j.dates })) },
    { id: 'lead', label: community.label, rows: community.stops },
  ]
  return (
    <div className="frame sub xp">
      <h1 className="sr-only">Experience</h1>
      <div className="xp-cols">
        {columns.map((col) => (
          <section key={col.id} className="xp-col" aria-labelledby={`xp-${col.id}`}>
            <h2 id={`xp-${col.id}`} className="xp-col-label">
              {col.label}
            </h2>
            <ul className="xp-list">
              {col.rows.map((r) => (
                // Outlined like the tech stack chips; read-only, so the controller skips them.
                <li key={r.name} className="xp-row">
                  <h3 className="xp-name">
                    {marks[r.name]?.startsWith('/') ? (
                      <img className="xp-logo" src={marks[r.name]} alt="" width={28} height={28} />
                    ) : (
                      <span className="xp-logo" aria-hidden="true">
                        {marks[r.name]}
                      </span>
                    )}
                    {r.name}
                  </h3>
                  <p className="xp-meta">
                    {r.role}{' '}
                    <span className="xp-dates">
                      <span aria-hidden="true">· </span>
                      <span className="sr-only">, </span>
                      {ending(r.dates)}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
            {col.id === 'work' && <p className="xp-more">{work.more}</p>}
          </section>
        ))}
      </div>

      {/* Chips grouped by category, on the same two columns as Work and Leadership */}
      <section className="xp-stack" aria-labelledby="xp-stack">
        <h2 id="xp-stack" className="xp-col-label">
          {about.stackLabel}
        </h2>
        <div className="xp-groups">
          {about.stack.map((g) => (
            <div key={g.group}>
              <h3 className="xp-group-label">{g.group}</h3>
              <ul className="xp-chips">
                {g.tools.map((t) => (
                  <li key={t.name} className="xp-chip">
                    <img src={`/assets/stack/${t.icon}.svg`} alt="" width={16} height={16} />
                    {t.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}
