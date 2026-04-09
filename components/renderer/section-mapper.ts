import { HeroSample } from '@blocks/hero-sample'

/**
 * Central Section Mapper
 *
 * Maps sectionBlock variant values to React components.
 * Hero components are static imports (above-fold LCP).
 * All other sections use dynamic imports for code splitting.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- dynamic imports return ComponentType<any>
export const SectionMapper: Record<string, React.ComponentType<any>> = {
  'hero-subpage': HeroSample,
}
