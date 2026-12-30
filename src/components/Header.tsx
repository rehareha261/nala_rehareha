import { useState } from 'react'
import { useContent } from '../useContent'
import { useActiveSection } from '../useActiveSection'

const LINK_CLASS =
  'whitespace-nowrap text-[13px] font-medium uppercase tracking-wide text-gray-500 transition-colors hover:text-ink'

export default function Header() {
  const { c } = useContent()
  const [open, setOpen] = useState(false)
  const active = useActiveSection()

  const navItems = [
    { href: '#intro', label: c.nav.about },
    { href: '#experience', label: c.nav.experience },
    { href: '#projects', label: c.nav.projects },
    { href: '#soft', label: c.nav.soft },
    { href: '#contact', label: c.nav.contact },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white">
      {/* Wide screens: same columns as the About section so the nav lines up with its copy */}
      <div className="flex h-24 items-center justify-between gap-6 px-5 sm:px-8 min-[1440px]:grid min-[1440px]:grid-cols-[33.3333%_1fr_auto] min-[1440px]:gap-0">
        {/* Brand */}
        <a href="#top" className="min-w-0 uppercase leading-tight">
          <span className="block font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
            {c.header.brand}
          </span>
          {/* The job title is long: it may take two balanced lines on a phone */}
          <span className="block text-balance text-[13px] font-light text-gray-400 sm:text-base">
            {c.header.tagline}
          </span>
        </a>

        {/* Nav (desktop) */}
        <nav className="hidden items-center gap-5 min-[1440px]:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.href === `#${active}` ? 'page' : undefined}
              className={`${LINK_CLASS} aria-[current]:text-bloom`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right actions (desktop) */}
        <div className="hidden items-center gap-5 pl-5 min-[1440px]:flex">
          <a
            href={c.header.cvUrl}
            download
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-bloom px-5 py-2.5 text-[13px] font-semibold uppercase tracking-wide text-white transition-transform hover:scale-[1.04]"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {c.header.downloadCv}
          </a>
        </div>

        {/* Burger (mobile) */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-ink min-[1440px]:hidden"
          aria-label={open ? c.header.closeMenu : c.header.openMenu}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav
          id="mobile-menu"
          className="border-t border-gray-100 bg-white min-[1440px]:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col px-5 py-3 sm:px-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={item.href === `#${active}` ? 'page' : undefined}
                className="rounded-md px-2 py-3 text-sm font-medium uppercase tracking-wide text-gray-500 hover:bg-gray-50 hover:text-ink aria-[current]:text-bloom"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2 border-t border-gray-100 pt-3">
              <a
                href={c.header.cvUrl}
                download
                className="flex-1 rounded-md bg-bloom px-3 py-2 text-center text-sm font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                {c.header.downloadCv}
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
