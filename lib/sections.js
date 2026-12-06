import profile from '@/data/profile.json'

/**
 * Single source of truth for the virtual-scroll step map.
 *
 * `<main>` in app/page.js is a 100vh scroll container; every "step" is one
 * viewport height. Section order here MUST match the DOM order in page.js and
 * `steps` MUST match each section's rendered height in vh:
 *
 *   VideoIntro                 100vh  -> 1 step
 *   HeroSection                100vh  -> 1 step
 *   AboutSection               100vh  -> 1 step
 *   ProjectsSection    n * 100vh      -> n steps (one per project)
 *   WorkExperienceSection      100vh  -> 1 step
 *   PublicationsFooterSection  300vh  -> 3 steps (sticky: pubs / interstitial / footer)
 *
 * Adding a section or changing a height means updating this list and nothing
 * else — page.js, Navbar and the in-page CTAs all derive from it.
 */
const SECTIONS = [
  { id: 'intro', steps: 1 },
  { id: 'hero', steps: 1 },
  { id: 'about', steps: 1 },
  { id: 'projects', steps: profile.projects.length },
  { id: 'experience', steps: 1 },
  { id: 'publications', steps: 3 },
]

/** Map of section id -> index of its first scroll step. */
export const SECTION_START = Object.freeze(
  SECTIONS.reduce(
    (acc, section) => {
      acc.map[section.id] = acc.cursor
      acc.cursor += section.steps
      return acc
    },
    { map: {}, cursor: 0 },
  ).map,
)

/** Total number of 100vh snap steps in the page. */
export const TOTAL_STEPS = SECTIONS.reduce((sum, s) => sum + s.steps, 0)

/** Last step of the sticky footer — where the contact block is fully visible. */
export const CONTACT_STEP = TOTAL_STEPS - 1

/** From this step onward the page background is dark, so the navbar inverts. */
export const DARK_FROM_STEP = SECTION_START.projects

/**
 * Ask app/page.js to animate the scroller to a given step.
 *
 * Scroll is owned exclusively by page.js (per AGENTS.md), so nothing else may
 * call `scrollTo`/`scrollTop` directly — doing so races the GSAP tween and the
 * busy lock. Components dispatch this instead.
 */
export const SCROLL_TO_STEP_EVENT = 'scroll-to-step'

export function scrollToStep(step) {
  window.dispatchEvent(
    new CustomEvent(SCROLL_TO_STEP_EVENT, { detail: { step } }),
  )
}
