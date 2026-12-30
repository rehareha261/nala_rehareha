import { useContent } from '../useContent'

/** Skills page: empty for now, apart from the shared profile card. */
export default function SoftSkills() {
  const { c } = useContent()

  return (
    <p className="flex min-h-[40vh] items-center justify-center text-center text-base italic text-gray-500 lg:min-h-[26rem]">
      {c.soft.blank}
    </p>
  )
}
