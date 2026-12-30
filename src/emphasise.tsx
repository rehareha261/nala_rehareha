/** Sets the **marked** fragments of a sentence in bold, so the text can be scanned. */
export function emphasise(text: string) {
  return text.split('**').map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      part
    ),
  )
}
