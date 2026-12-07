import type { ReactNode } from 'react'

// Inline line icons (no icon lib in the project); they inherit the title colour.
const ICONS = {
  compass: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18ZM15.5 8.5l-2 5-5 2 2-5z',
  book: 'M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2zM22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z',
}

/** The one title style on every page, like a Steam section header: line icon + sentence-case heading. */
export function Title({
  as: Tag = 'h1',
  icon,
  className,
  children,
}: {
  as?: 'h1' | 'h2'
  icon: keyof typeof ICONS
  className?: string
  children: ReactNode
}) {
  return (
    <Tag className={className ? `page-title ${className}` : 'page-title'}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={ICONS[icon]} />
      </svg>
      {children}
    </Tag>
  )
}

/** Renders **highlighted** words from content.ts as <strong>. */
export const rich = (text: string): ReactNode =>
  text.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))
