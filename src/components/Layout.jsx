import { Suspense, useEffect, useRef, useState } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Navbar from './Navbar'
import Footer from './Footer'
import AnimatedBackground from './AnimatedBackground'
import ClickSpark from './ClickSpark'
import useTheme from '../hooks/useTheme'
import { ScrollContainerContext } from '../context/scrollContainer'
import { hasSplash, hideSplash, whenIntroReady } from '../intro'

export default function Layout() {
  const location = useLocation()
  const outlet = useOutlet()
  const scrollRef = useRef(null)
  const prevPathRef = useRef(location.pathname)
  const { theme } = useTheme()
  // Nothing mounts while the splash (index.html) is up; everything mounts as it
  // fades, so the background, hero and reveals animate in view.
  const [ready, setReady] = useState(() => !hasSplash())

  useEffect(() => {
    if (ready) return
    let cancelled = false
    whenIntroReady(location.pathname).then(() => {
      if (cancelled) return
      setReady(true)
      hideSplash()
    })
    return () => {
      cancelled = true
    }
    // Runs once: the splash only covers the first load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Going to a *different* page scrolls to top in AnimatePresence's
  // onExitComplete (below). This covers picking the page you're already on
  // (e.g. "Home" in the menu while on Home): glide back to the top.
  useEffect(() => {
    if (prevPathRef.current === location.pathname) {
      scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
    }
    prevPathRef.current = location.pathname
  }, [location.key, location.pathname])

  if (!ready) return null

  return (
    // reducedMotion="user": honours the OS "reduce motion" setting
    <MotionConfig reducedMotion="user">
      {/* Canvas sparks need a real colour, not a CSS variable */}
      <ClickSpark sparkColor={theme === 'light' ? '#0f766e' : '#5eead4'} sparkRadius={22} sparkSize={10} sparkCount={8}>
      <AnimatedBackground />
      <div className="relative z-10 h-dvh flex flex-col">
        <Navbar />

        <ScrollContainerContext.Provider value={scrollRef}>
          {/* `relative` makes this the containing block for absolutely positioned
              descendants (e.g. sr-only text), so they scroll and clip in here
              instead of stretching the document behind the header/footer. */}
          <div ref={scrollRef} className="relative flex-1 overflow-y-auto overflow-x-hidden">
            <AnimatePresence
              mode="wait"
              initial={false}
              onExitComplete={() => scrollRef.current?.scrollTo({ top: 0 })}
            >
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <Suspense fallback={null}>{outlet}</Suspense>
              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollContainerContext.Provider>

        <Footer />
      </div>
      </ClickSpark>
    </MotionConfig>
  )
}
