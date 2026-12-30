import { useState } from 'react'

interface Props {
  /**
   * One of:
   *  - a local path / URL (starts with "/" or "http") → used directly
   *  - a Simple Icons slug prefixed with "si:"
   *  - a Devicon slug (e.g. "react")
   */
  icon: string
  name: string
  /** pixel size of the square icon */
  size?: number
  className?: string
}

const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons'
const SIMPLEICONS_BASE = 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons'

/** Build the ordered list of candidate URLs for a given slug. */
function candidates(icon: string): string[] {
  // Direct image path or URL (e.g. "/logos/smartelia.png")
  if (icon.startsWith('/') || icon.startsWith('http')) {
    return [icon]
  }
  if (icon.startsWith('si:')) {
    const slug = icon.slice(3)
    return [`${SIMPLEICONS_BASE}/${slug}.svg`]
  }
  // Most Devicon icons ship an "-original"; a few only have "-plain".
  return [
    `${DEVICON_BASE}/${icon}/${icon}-original.svg`,
    `${DEVICON_BASE}/${icon}/${icon}-plain.svg`,
  ]
}

/**
 * Renders a technology / brand logo from the Devicon or Simple Icons CDN.
 * Falls back through alternate URLs and finally to a lettered badge so a
 * missing CDN icon never leaves an empty or broken image.
 */
export default function BrandIcon({ icon, name, size = 40, className = '' }: Props) {
  const urls = candidates(icon)
  const [idx, setIdx] = useState(0)
  const failed = idx >= urls.length

  if (failed) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-md bg-gray-100 font-semibold text-gray-500 ${className}`}
        style={{ width: size, height: size, fontSize: size * 0.4 }}
        aria-hidden="true"
      >
        {name.charAt(0).toUpperCase()}
      </span>
    )
  }

  return (
    <img
      src={urls[idx]}
      alt={name}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className={className}
      onError={() => setIdx((i) => i + 1)}
    />
  )
}
