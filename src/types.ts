// Shared content types used by the FR/EN locale files and the components.
// Everything the site renders is typed here so the locale files stay consistent.

export interface ProjectItem {
  /** Organisation / context name shown next to the icon */
  org: string
  /** Devicon slug (https://devicon.dev) OR a Simple Icons slug prefixed with "si:" */
  icon: string
  /** e.g. "Pro" or "Personnel" / "Personal" */
  typeBadge: string
  /** e.g. "En cours" / "Terminé" */
  statusBadge: string
  /** true => green "done" style, false => amber "in progress" style */
  done: boolean
  title: string
  role: string
  challenge: string
  solution: string
  results: string
  /** external link to the project; leave empty "" to show the "private project" label */
  link: string
}

export interface TechIcon {
  name: string
  /** Devicon slug OR "si:<simple-icons-slug>" when no Devicon exists */
  icon: string
}

export interface TechDomain {
  title: string
  /** short tagline shown on the card */
  subtitle: string
  /** longer description shown in the "learn more" modal */
  description: string
  icons: TechIcon[]
  /** proof points — real projects / experience using this domain (modal) */
  proofs: string[]
}

export interface ExperienceItem {
  period: string
  /** first month of the job, "YYYY-MM": used to work out its duration */
  start: string
  /** last month of the job, "YYYY-MM". Leave out while the job is ongoing. */
  end?: string
  role: string
  company: string
  /** Official website, opened when the company is clicked */
  companyUrl?: string
  /** Optional company logo URL shown before the role. Leave out for a lettered badge. */
  logo?: string
  location: string
  achievements: string[]
  tags: string[]
}

export interface EducationItem {
  period: string
  /** Degree name, e.g. "Master Informatique MBDS" */
  degree: string
  school: string
  /** Optional link to the school's website. Leave '' to show plain text. */
  schoolUrl?: string
  /** Optional logo image URL shown before the school name. Leave '' to hide. */
  logo?: string
  /** Optional distinction shown in green, e.g. "Major de promotion". Leave '' to hide. */
  highlight?: string
  /** Descriptive bullet points about the programme */
  details: string[]
}

export interface LanguageItem {
  name: string
  level: string
  /** Proficiency on a 0–100 scale, used for the level bar */
  value: number
}

export interface Certification {
  /** date obtained, e.g. "Juin 2024" (shown in the left column) */
  period: string
  name: string
  /** issuing organisation, shown after "@" */
  issuer: string
  /** descriptive bullet points */
  details: string[]
  /** optional link to verify the certificate; leave '' to hide */
  url?: string
}

export interface SoftSkill {
  title: string
  text: string
}

export interface Interest {
  title: string
  text: string
}
