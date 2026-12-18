import { pageLoaders } from './routes'
import { now } from './data/now'
import { education } from './data/profile'
import { DESKTOP_QUERY } from './hooks/useIsDesktop'

// Drives the splash screen in index.html (#splash). The page waits behind it,
// unmounted. When everything is loaded the page mounts, gets HANDOFF_MS to
// start painting and animating under the splash, and then the splash fades
// over it, so the two overlap instead of leaving an empty frame between them.

const MIN_VISIBLE_MS = 1200 // counted from navigation start, so slow loads add no extra wait
const MAX_WAIT_MS = 4000 // never hold the page back longer than this
const HANDOFF_MS = 350 // page renders under the splash this long before the fade starts
const FADE_MS = 800 // matches the transition in index.html

const BASE = import.meta.env.BASE_URL

// Images visible on first view of each page. Preloaded behind the splash so
// they don't pop in after it fades. (Derived from the data files, so they stay in sync.)
const firstViewImages = {
  '/': [`${BASE}images/hero-decoration.png`, `${BASE}images/profile-pic.jpg`, ...now.map(item => item.image)],
  '/about': education.map(item => item.logo).filter(Boolean),
}

// The animated WebGL background (desktop only).
export const loadBalatro = () => import('./components/Balatro')

const loadImage = src =>
  new Promise(resolve => {
    const img = new Image()
    img.onload = img.onerror = resolve // a broken image must not block the page
    img.src = src
  })

export const hasSplash = () => typeof document !== 'undefined' && !!document.getElementById('splash')

let ready
export function whenIntroReady(pathname) {
  ready ??= Promise.race([
    Promise.all([
      new Promise(resolve => setTimeout(resolve, Math.max(0, MIN_VISIBLE_MS - performance.now()))),
      document.fonts?.ready,
      (pageLoaders[pathname] ?? pageLoaders['/'])().catch(() => {}),
      ...(firstViewImages[pathname] ?? []).map(loadImage),
      window.matchMedia(DESKTOP_QUERY).matches ? loadBalatro().catch(() => {}) : null,
    ]),
    new Promise(resolve => setTimeout(resolve, MAX_WAIT_MS)),
  ])
  return ready
}

// Call right after mounting the page: waits for it to start painting, then fades.
export function hideSplash() {
  const splash = document.getElementById('splash')
  if (!splash) return
  setTimeout(() => {
    splash.classList.add('splash--out')
    setTimeout(() => splash.remove(), FADE_MS + 100)
  }, HANDOFF_MS)
}
