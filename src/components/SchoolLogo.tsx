import { useState } from 'react'

interface Props {
  src?: string
  name: string
  /** rendered height in px; width is automatic (object-contain) */
  height?: number
  /** cap the width for wide wordmark logos */
  maxWidth?: number
}

/**
 * School/organisation logo loaded from a URL, rendered at a fixed height with
 * automatic width so both square icons and wide wordmarks look right.
 * Falls back to a lettered badge if the image is missing or fails to load.
 */
export default function SchoolLogo({ src, name, height = 28, maxWidth = 140 }: Props) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <span
        className="inline-flex shrink-0 items-center justify-center rounded-md bg-gray-100 font-semibold text-gray-500"
        style={{ width: height, height, fontSize: height * 0.45 }}
        aria-hidden="true"
      >
        {name.charAt(0).toUpperCase()}
      </span>
    )
  }

  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      className="w-auto shrink-0 object-contain"
      style={{ height, maxWidth }}
      onError={() => setFailed(true)}
    />
  )
}
