import { Suspense, lazy } from 'react'
import useIsDesktop from '../hooks/useIsDesktop'
import useTheme from '../hooks/useTheme'
import { loadBalatro } from '../intro'

// Loaded on demand: phones never download the WebGL code at all.
// (On desktop the splash preloads it, see intro.js.)
const Balatro = lazy(loadBalatro)

// Paint colours per theme. Balatro reads its props every frame, so switching
// theme recolours the running animation without restarting it.
const PALETTES = {
  dark:  { color1: '#1E3A66', color2: '#152032', color3: '#0B1120', crt: 1 },
  light: { color1: '#BFD3EC', color2: '#DCE6F2', color3: '#F4F6F9', crt: 0.35 },
}

export default function AnimatedBackground() {
  const isDesktop = useIsDesktop()
  const { theme } = useTheme()
  if (!isDesktop) return null

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none">
      <Suspense fallback={null}>
        <Balatro
          {...PALETTES[theme]}
          swirl={0}
          pixelSize={0}
          mouseInteraction={false}
          lighting={0}
          speed={0.1}
          scale={3}
          detail={4}
        />
      </Suspense>
      {/* Veil in the page colour so text stays readable over the paint */}
      <div className="absolute inset-0 bg-page/35" />
    </div>
  )
}
