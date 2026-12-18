import { useTranslation } from 'react-i18next'
import Reveal from './Reveal'
import TiltedCard from './TiltedCard'

const BASE = import.meta.env.BASE_URL

export default function Bio() {
  const { t } = useTranslation()

  return (
    <Reveal>
    <section className="flex flex-row items-center gap-4 py-5">
      <div className="w-35 h-35 md:w-45 md:h-45 flex-shrink-0">
        <TiltedCard
          imageSrc={`${BASE}images/profile-pic.jpg`}
          altText="Ángel Zamora"
          containerWidth="100%"
          containerHeight="100%"
          imageWidth="100%"
          imageHeight="100%"
          radius="50%"
          rotateAmplitude={14}
          scaleOnHover={1.06}
          glare={0.35}
          showTooltip={false}
          gyroscope={false}
          intro={false}
        />
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-fg font-semibold text-md md:text-3xl leading-snug">
          {t('bio.primary')}
        </p>
        <p className="text-muted text-sm md:text-lg leading-relaxed">
          {t('bio.secondary')}
        </p>
      </div>
    </section>
    </Reveal>
  )
}
