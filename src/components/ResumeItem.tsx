import type { ReactNode } from 'react'
import { emphasise } from '../emphasise'

interface Props {
  period: string
  /** length of the period, shown in brackets after it, e.g. "1 year 8 months" */
  duration?: string
  /** small logo shown before the subtitle (company, school…) */
  logo?: ReactNode
  title: string
  /** line under the title: company, school, issuer… */
  subtitle?: ReactNode
  /** official website of the company or school: makes its logo and name a link */
  href?: string
  /** distinction, e.g. "Major de promotion" */
  highlight?: string
  /** one sentence each; a fragment wrapped in **double stars** is set in bold */
  points: string[]
  tags?: string[]
  /** extra link shown at the bottom of the row */
  footer?: ReactNode
}

/** One row of the resume: title on the left, period on the right, details underneath. */
export default function ResumeItem({
  period,
  duration,
  logo,
  title,
  subtitle,
  href,
  highlight,
  points,
  tags = [],
  footer,
}: Props) {
  return (
    <li className="grid gap-x-8 border-t border-gray-200 py-7 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-[1fr_auto] md:items-baseline">
      {/* Period: above the title on a phone, on the same line to its right from tablets up */}
      <p className="mb-2 text-sm text-gray-500 md:order-2 md:mb-0 md:whitespace-nowrap md:text-right">
        <span className="whitespace-nowrap">{period}</span>
        {duration && <span className="whitespace-nowrap"> ({duration})</span>}
      </p>

      <h4 className="text-balance text-xl font-semibold leading-snug text-ink md:order-1">{title}</h4>

      {/* Details: under the title, kept to a comfortable line length */}
      <div className="md:order-3 md:col-span-2 md:max-w-[41rem]">
        {(subtitle || logo) && (
          <div className="mt-1.5 flex text-base text-gray-600">
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 hover:text-ink"
              >
                {logo}
                <span className="underline-offset-4 group-hover:underline">{subtitle}</span>
                {/* Tells it is a link, also on touch screens where nothing hovers */}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="-ml-1 text-gray-400 group-hover:text-ink">
                  <path d="M7 17L17 7M17 7H9M17 7v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2.5">
                {logo}
                {subtitle}
              </span>
            )}
          </div>
        )}
        {highlight && <p className="mt-1 font-medium text-bloom">{highlight}</p>}

        {/* Several points read as a list; a single one as a plain paragraph */}
        {points.length === 1 && (
          <p className="mt-3 text-base leading-relaxed text-gray-700">{emphasise(points[0])}</p>
        )}
        {points.length > 1 && (
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-gray-700 marker:text-gray-400">
            {points.map((point, i) => (
              <li key={i}>{emphasise(point)}</li>
            ))}
          </ul>
        )}

        {tags.length > 0 && (
          <p className="mt-3 text-sm leading-relaxed text-gray-500">{tags.join(' · ')}</p>
        )}

        {footer && <div className="mt-3">{footer}</div>}
      </div>
    </li>
  )
}
