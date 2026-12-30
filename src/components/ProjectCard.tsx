import { useContent } from '../useContent'
import type { ProjectItem } from '../types'
import BrandIcon from './BrandIcon'

interface Props {
  project: ProjectItem
}

function Block({ label, text, strong }: { label: string; text: string; strong?: boolean }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[7.5rem_1fr] sm:gap-6">
      <dt className="pt-0.5 text-sm text-gray-500">{label}</dt>
      <dd
        className={`text-base leading-relaxed ${strong ? 'font-semibold text-ink' : 'text-gray-700'}`}
      >
        {text}
      </dd>
    </div>
  )
}

export default function ProjectCard({ project }: Props) {
  const { c } = useContent()
  const p = c.projects

  return (
    <article className="grid gap-x-8 border-t border-gray-200 py-8 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-[1fr_auto] md:items-baseline">
      {/* Status · link: above the title on a phone, on the same line to its right from tablets up
          (same place as the period of a resume row) */}
      <p className="mb-2 flex flex-wrap items-center gap-x-2 text-sm text-gray-500 md:order-2 md:mb-0 md:justify-end md:whitespace-nowrap">
        <span className={project.done ? 'text-emerald-700' : 'text-amber-700'}>
          {project.statusBadge}
        </span>
        <span aria-hidden="true">·</span>
        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-ink hover:underline"
          >
            {p.viewProject}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M7 17L17 7M17 7H9M17 7v8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        ) : (
          <span className="inline-flex items-center gap-1">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="2" />
              <path d="M8 11V8a4 4 0 118 0v3" stroke="currentColor" strokeWidth="2" />
            </svg>
            {p.privateProject}
          </span>
        )}
      </p>

      {/* Same type as the resume rows */}
      <h3 className="text-balance font-sans text-xl font-semibold leading-snug text-ink md:order-1">
        {project.title}
      </h3>

      <div className="md:order-3 md:col-span-2">
        {/* Organisation · role */}
        <p className="mt-1.5 flex items-start gap-2.5 text-base text-gray-600">
          <BrandIcon icon={project.icon} name={project.org} size={22} className="mt-px shrink-0" />
          <span>
            {project.org} · {project.role}
          </span>
        </p>

        <dl className="mt-5 max-w-3xl space-y-5">
          <Block label={p.challenge} text={project.challenge} />
          <Block label={p.solution} text={project.solution} />
          <Block label={p.results} text={project.results} strong />
        </dl>
      </div>
    </article>
  )
}
