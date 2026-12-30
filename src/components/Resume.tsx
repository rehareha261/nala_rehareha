import type { ReactNode } from 'react'
import { useContent } from '../useContent'
import SchoolLogo from './SchoolLogo'
import ResumeItem from './ResumeItem'

/**
 * Length of a job, e.g. "1 year 8 months". Both the first and the last month
 * count, and a job without an end runs up to the current month.
 */
function duration(start: string, end?: string) {
  const months = (ym: string) => {
    const [y, m] = ym.split('-').map(Number)
    return y * 12 + m
  }
  const now = new Date()
  const last = end ? months(end) : now.getFullYear() * 12 + now.getMonth() + 1
  const total = Math.max(1, last - months(start) + 1)
  const count = (n: number, unit: string) => `${n} ${unit}${n > 1 ? 's' : ''}`
  const years = Math.floor(total / 12)
  const rest = total % 12
  return [years && count(years, 'year'), rest && count(rest, 'month')].filter(Boolean).join(' ')
}

/** A titled part of the resume (experience, education, certifications). */
function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      {/* Same size as the title of the other pages */}
      <h3 className="mb-8 text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">{title}</h3>
      <ul>{children}</ul>
    </div>
  )
}

export default function Resume() {
  const { c } = useContent()
  const x = c.experience
  const e = c.education

  return (
    <div className="max-w-4xl space-y-16">
      <Group title={x.title}>
        {x.items.map((item, i) => (
          <ResumeItem
            key={i}
            period={item.period}
            duration={duration(item.start, item.end)}
            logo={<SchoolLogo src={item.logo} name={item.company} height={22} maxWidth={22} />}
            title={item.role}
            subtitle={[item.company, item.location].filter(Boolean).join(' · ')}
            href={item.companyUrl}
            points={item.achievements}
            tags={item.tags}
          />
        ))}
      </Group>

      <Group title={e.educationLabel}>
        {e.items.map((item, i) => (
          <ResumeItem
            key={i}
            period={item.period}
            title={item.degree}
            logo={item.logo && <SchoolLogo src={item.logo} name={item.school} height={22} maxWidth={70} />}
            subtitle={item.school}
            href={item.schoolUrl}
            highlight={item.highlight}
            points={item.details}
          />
        ))}
      </Group>

      <Group title={e.certificationsLabel}>
        {e.certifications.map((cert, i) => (
          <ResumeItem
            key={i}
            period={cert.period}
            title={cert.name}
            logo={<SchoolLogo name={cert.issuer} height={22} />}
            subtitle={cert.issuer}
            points={cert.details}
            footer={
              cert.url && (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-bloom hover:underline"
                >
                  {e.verifyLabel}
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7 17L17 7M17 7H9M17 7v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              )
            }
          />
        ))}
      </Group>
    </div>
  )
}
