import { useContent } from '../useContent'
import SectionHeader from './SectionHeader'

export default function Contact() {
  const { c } = useContent()
  const ct = c.contact

  const items = [
    {
      label: ct.emailLabel,
      value: ct.email,
      href: `mailto:${ct.email}`,
      icon: (
        <path
          d="M4 6h16v12H4z M4 7l8 6 8-6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      ),
    },
    {
      label: ct.phoneLabel,
      value: ct.phone,
      href: ct.phoneHref,
      icon: (
        <path
          d="M5 4h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      ),
    },
    {
      label: ct.linkedinLabel,
      value: 'Rehareha Ranaivo',
      href: ct.linkedinUrl,
      icon: (
        <path
          d="M6.5 8.5v9M6.5 5.5v.01M11 17v-5a2.5 2.5 0 015 0v5M11 11v6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      ),
    },
    {
      label: ct.githubLabel,
      value: 'rehareha261',
      href: ct.githubUrl,
      icon: (
        <path
          d="M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a4 4 0 011-2.7c-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9 9 0 014.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6a4 4 0 011 2.7c0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.8v2.6c0 .3.2.6.7.5A10 10 0 0012 2z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
          fill="none"
        />
      ),
    },
  ]

  return (
    <>
      <SectionHeader title={ct.title} subtitle={ct.subtitle} />

      <div className="grid gap-5 sm:grid-cols-2">
        {items.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith('http') ? '_blank' : undefined}
            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:border-gray-300 hover:shadow"
          >
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-700 transition group-hover:bg-ink group-hover:text-white">
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                {item.icon}
              </svg>
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold uppercase tracking-wide text-gray-400">
                {item.label}
              </span>
              <span className="block truncate font-medium text-gray-800">
                {item.value}
              </span>
            </span>
          </a>
        ))}
      </div>
    </>
  )
}
