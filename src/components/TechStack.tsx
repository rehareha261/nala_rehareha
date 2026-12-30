import { useContent } from '../useContent'

/** Tech stack: one row per domain, laid out like the blocks of a project. */
export default function TechStack() {
  const { c } = useContent()

  return (
    <div className="max-w-3xl">
      <h3 className="font-sans text-xl font-semibold leading-snug text-ink">{c.tech.title}</h3>
      <dl className="mt-5 space-y-4 sm:space-y-3">
        {c.tech.domains.map((domain) => (
          <div key={domain.title} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
            <dt className="text-sm text-gray-500 sm:pt-1">{domain.title}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-2 text-[15px] leading-7 text-gray-700 sm:text-[17px]">
                {domain.icons.map((tech, i) => (
                  <li key={tech.name} className="whitespace-nowrap">
                    {tech.name}
                    {i < domain.icons.length - 1 && (
                      <span aria-hidden="true" className="ml-2 text-gray-400">
                        ·
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
