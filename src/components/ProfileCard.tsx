import { useContent } from '../useContent'

interface Props {
  /** keep the portrait on phones and tablets too (About page) */
  portraitOnSmall?: boolean
  /** handwritten note under the portrait (About page) */
  note?: string
}

/** Portrait and contact links shown beside every section. */
export default function ProfileCard({ portraitOnSmall = false, note }: Props) {
  const { c } = useContent()
  const ct = c.contact

  const links = [
    { label: ct.githubLabel, value: 'rehareha261', href: ct.githubUrl },
    { label: ct.linkedinLabel, value: 'Rehareha Ranaivo', href: ct.linkedinUrl },
    { label: ct.emailLabel, value: ct.email, href: `mailto:${ct.email}` },
  ]

  return (
    <aside className="w-full lg:max-w-[15rem]">
      {/* Stacked layout (phones, tablets): the portrait only opens the About page,
          so the other sections start with their content */}
      <img
        src={`${import.meta.env.BASE_URL}rehareha-portrait.jpg`}
        alt={c.hero.imageAlt}
        width={797}
        height={1000}
        decoding="async"
        className={`${
          portraitOnSmall ? 'mx-auto block max-w-[15rem] lg:mx-0 lg:max-w-none' : 'hidden lg:block'
        } aspect-[4/5] w-full rounded-b-[4rem] rounded-t-2xl object-cover object-top [mask-image:linear-gradient(to_bottom,transparent_1.5%,black_3%)]`}
      />

      {/* Handwritten note (Kalam, loaded in index.html) */}
      {note && (
        <p className="mx-auto mt-4 flex max-w-[15rem] -rotate-2 items-start gap-2 font-['Kalam',cursive] text-xl leading-[1.35] text-bloom lg:mx-0">
          <svg width="14" height="21" viewBox="0 0 16 24" fill="none" aria-hidden="true" className="mt-0.5 shrink-0">
            <path d="M8.5 22C8 15 8 9 8.4 3M3 8.5C5 6.5 6.8 4.6 8.4 2.5c1.4 2 3 3.8 4.8 5.6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {note}
        </p>
      )}

      {/* Stacked layout: the links stay on one line */}
      <ul className={`flex flex-wrap gap-x-6 gap-y-2 lg:hidden ${portraitOnSmall ? 'mt-8 justify-center' : ''}`}>
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="text-[13px] font-medium uppercase tracking-wide text-ink underline decoration-gray-300 underline-offset-4 hover:text-bloom"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <dl className="mt-7 hidden space-y-4 lg:block">
        {links.map((link) => (
          <div key={link.label}>
            <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
              {link.label}
            </dt>
            <dd className="mt-0.5">
              <a
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="break-words text-[15px] text-ink underline-offset-4 hover:text-bloom hover:underline"
              >
                {link.value}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  )
}
