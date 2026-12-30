interface Props {
  title: string
  subtitle?: string
}

/** H2 title + optional muted subtitle used to open a section (matches the reference). */
export default function SectionHeader({ title, subtitle }: Props) {
  return (
    // Without a subtitle, the gap matches the one under the resume titles
    <header className={`max-w-2xl ${subtitle ? 'mb-12' : 'mb-8'}`}>
      <h2 className="text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-lg text-gray-600">{subtitle}</p>}
    </header>
  )
}
