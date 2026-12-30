import { useContent } from '../useContent'

export default function Cover() {
  const { c } = useContent()

  return (
    <section id="top" className="relative h-[100svh] min-h-[540px] overflow-hidden bg-[#2c3324]">
      <img
        src={`${import.meta.env.BASE_URL}meadow.gif`}
        alt=""
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Dark scrim so the white text stays readable over the meadow */}
      <div aria-hidden="true" className="absolute inset-0 bg-black/45" />

      <div className="relative z-10 flex h-full flex-col items-center px-5 text-center text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.35)]">
        <div className="flex flex-1 flex-col items-center justify-center">
          <p className="text-base font-normal uppercase tracking-wide sm:text-2xl">
            {c.hero.eyebrow}
          </p>
          <h1 className="mt-3 text-5xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            {c.hero.name}
          </h1>
          <p className="mt-6 text-balance text-base font-normal uppercase tracking-wide sm:mt-8 sm:text-2xl">
            {c.hero.lead.replace(/\.$/, '')}
          </p>
        </div>

        <a
          href={c.cover.ctaHref}
          className="mb-10 inline-flex items-center gap-2 rounded-full bg-[#fdfbee] px-7 text-[#1f2d1f] [text-shadow:none] py-3.5 text-sm font-semibold uppercase tracking-wide shadow-sm transition-transform hover:scale-[1.04] sm:mb-14 sm:px-9 sm:py-4 sm:text-base"
        >
          {c.cover.cta}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 4v15M5.5 12.5L12 19l6.5-6.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </section>
  )
}
