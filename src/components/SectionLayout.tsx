import type { ReactNode } from 'react'
import ProfileCard from './ProfileCard'

interface Props {
  id: string
  /** keep the portrait on phones and tablets too (About page) */
  portraitOnSmall?: boolean
  /** handwritten note under the portrait (About page) */
  portraitNote?: string
  children: ReactNode
}

/** Shell shared by every section: profile card on the left, content on the right. */
export default function SectionLayout({ id, portraitOnSmall, portraitNote, children }: Props) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-gray-200">
      {/* Wide screens: same columns as the header */}
      <div className="mx-auto max-w-content gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid lg:grid-cols-[17rem_1fr] min-[1440px]:max-w-none min-[1440px]:grid-cols-[33.3333%_1fr] min-[1440px]:gap-0">
        <div className="mb-10 lg:mb-0 min-[1440px]:pr-10">
          <div className="lg:sticky lg:top-32">
            <ProfileCard portraitOnSmall={portraitOnSmall} note={portraitNote} />
          </div>
        </div>

        <div className="min-w-0">
          {children}
        </div>
      </div>
    </section>
  )
}
