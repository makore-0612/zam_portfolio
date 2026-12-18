import { useTranslation } from 'react-i18next'
import SocialLinks from './SocialLinks'
import { EMAIL } from '../data/social'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-line/80 bg-page/70 backdrop-blur-md mt-auto">
      <div className="w-full max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <span className="text-subtle text-sm">© 2026</span>

        <a
          href={`mailto:${EMAIL}`}
          className="text-muted text-sm hover:text-fg transition-colors"
        >
          {t('footer.contact')}
        </a>

        <SocialLinks />
      </div>
    </footer>
  )
}
