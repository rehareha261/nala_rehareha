import { useContent } from '../useContent'

export default function Footer() {
  const { c } = useContent()
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-content px-5 py-8 sm:px-8">
        <p className="text-center text-sm text-muted">{c.footer.rights}</p>
      </div>
    </footer>
  )
}
