import { useTranslation } from 'react-i18next'
import DotGrid from './DotGrid'
import useIsDesktop from '../hooks/useIsDesktop'
import useTheme from '../hooks/useTheme'
import SplitText from './SplitText'

const BASE = import.meta.env.BASE_URL

// Hex only (the grid is drawn in WebGL). Base ≈ the old 18% dots over the page.
const DOT_COLORS = {
  dark:  { baseColor: '#373c48', activeColor: '#2dd4bf' },
  light: { baseColor: '#cbced4', activeColor: '#0f766e' },
}

export default function Hero() {
  const { t } = useTranslation()
  const isDesktop = useIsDesktop()
  const { theme } = useTheme()

  return (
    <section className="relative pt-6 pb-4">
      {isDesktop && (
        <div aria-hidden="true" className="absolute top-0 right-0 w-[360px] h-[180px] pointer-events-none select-none">
          <DotGrid
            {...DOT_COLORS[theme]}
            dotSize={3}
            gap={18}
            proximity={110}
            shockRadius={200}
            shockStrength={3}
          />
        </div>
      )}

      <div className="hidden md:block absolute top-18 right-60 w-40 md:w-50 pointer-events-none select-none z-10">
        <img
          src={`${BASE}images/hero-decoration.png`}
          alt=""
          className="md:w-full opacity-80"
        />
      </div>

      <div className="relative z-20 pt-2 flex flex-col items-start">
        <SplitText
          text={t('hero.line1')}
          tag="p"
          className="text-fg text-3xl md:text-4xl font-normal leading-snug"
          delay={100}
          duration={1.2}
          ease="power3.out"
          splitType="words"
          from={{ opacity: 0, y: 28 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="0px"
          textAlign="left"
        />
        <div className="mt-1">
          <SplitText
            text={t('hero.line2')}
            tag="h1"
            className="text-fg text-8xl md:text-9xl font-extrabold leading-none tracking-tight pb-5"
            delay={80}
            duration={1.5}
            ease="power4.out"
            splitType="chars"
            from={{ opacity: 0, y: 60 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="0px"
            textAlign="left"
          />
        </div>
      </div>
    </section>
  )
}
