const TARGET_OFFSET_BELOW_HEADER = 16 // section top lands header-bottom + 16px (within the 8-40px band)
export const SECTION_IDS = new Set(['services', 'about', 'projects', 'contact'])

type ScrollBehavior = 'auto' | 'smooth'

// Scrolls `id` so its top sits TARGET_OFFSET_BELOW_HEADER px below the header bottom.
// 'smooth' is used for normal link clicks; 'auto' jumps instantly (x/y form of
// scrollTo, which ignores html { scroll-behavior: smooth }) and is used for
// reduced motion and for correction pumps that must not restart smooth scrolls.
function scrollToElementId(id: string, behavior: ScrollBehavior): void {
  const el = document.getElementById(id)
  if (!el) return
  const header = document.querySelector('header')
  const headerBottom = header ? Math.round(header.getBoundingClientRect().bottom) : 0
  const targetTop = Math.round(el.getBoundingClientRect().top + window.scrollY - (headerBottom + TARGET_OFFSET_BELOW_HEADER))
  if (behavior === 'smooth') {
    window.scrollTo({ top: targetTop, behavior: 'smooth' })
  } else {
    // Instant jump: scroll-behavior: smooth on html neutralizes window.scrollTo(x, y),
    // behavior: 'auto' options and scrollTop setters, so temporarily switch to auto.
    const html = document.documentElement
    const saved = html.style.scrollBehavior
    html.style.scrollBehavior = 'auto'
    window.scrollTo(0, targetTop)
    html.style.scrollBehavior = saved
  }
}

// True when the section for `id` sits within the target band below the header
// AND the location hash still refers to that section.
function hashSectionInBand(id: string): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false
  if (window.location.hash !== `#${id}`) return false
  const el = document.getElementById(id)
  const header = document.querySelector('header')
  if (!el || !header) return false
  const hb = Math.round(header.getBoundingClientRect().bottom)
  const top = Math.round(el.getBoundingClientRect().top)
  return top >= hb + 8 && top <= hb + 40
}

// Re-measures the layout every animation frame for `maxDurationMs` and snaps the
// target section back into the target band whenever it is not there. Absorbs
// late web-font/image layout shifts and hash loads that land before the final
// layout is known. Jumps are instant so a running smooth scroll is never restarted
// frame-by-frame. Guards on the hash so a pump from a superseded click never
// resurrects a stale section.
function correctHashPosition(id: string, maxDurationMs: number): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  const end = Date.now() + maxDurationMs
  const pump = () => {
    if (window.location.hash !== `#${id}`) return
    if (!hashSectionInBand(id)) scrollToElementId(id, 'auto')
    if (Date.now() < end) requestAnimationFrame(pump)
  }
  requestAnimationFrame(pump)
}

export function scrollToSection(hash: string): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  const id = hash.replace(/^#/, '')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  scrollToElementId(id, reduced ? 'auto' : 'smooth')
  history.pushState(null, '', `#${id}`)

  // Let the smooth scroll play first, then re-correct so late layout shifts
  // (web fonts, lazy images) cannot leave the section hidden behind the header.
  setTimeout(() => correctHashPosition(id, 4000), 600)

  if (typeof document.fonts !== 'undefined' && 'ready' in document.fonts) {
    document.fonts.ready.then(() => correctHashPosition(id, 4000))
  }
}

// Corrects the scroll position on direct hash loads (e.g. /dhronetech#projects).
// Next.js/hydration scrolls hash targets to the viewport top, hiding them behind
// the fixed header. Corrects over a settling window and once more when web fonts
// finish swapping.
export function scrollToCurrentHash(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  const id = window.location.hash.replace(/^#/, '')
  if (!window.location.hash || !SECTION_IDS.has(id)) return

  correctHashPosition(id, 4000)

  if (typeof document.fonts !== 'undefined' && 'ready' in document.fonts) {
    document.fonts.ready.then(() => correctHashPosition(id, 4000))
  }
}

// Re-corrects the hash position on scroll while the page settles, so Next.js's
// native hash scroll (which ignores scroll-margin) cannot leave a section hidden
// behind the fixed header. Returns a cleanup function for the effect.
export function watchHashPosition(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return () => {}
  const onScroll = () => {
    const id = window.location.hash.replace(/^#/, '')
    if (id && SECTION_IDS.has(id) && !hashSectionInBand(id)) scrollToElementId(id, 'auto')
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  const stop = setTimeout(() => window.removeEventListener('scroll', onScroll), 8000)
  return () => {
    window.removeEventListener('scroll', onScroll)
    clearTimeout(stop)
  }
}
