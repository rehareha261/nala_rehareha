import { en } from './locales/en'

/** Typed access to the site content (the site is in English only). */
export function useContent() {
  return { c: en }
}
