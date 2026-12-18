import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Reveal from './Reveal'
import DecryptedText from './DecryptedText'
import FoldSend from './FoldSend'
import { EMAIL, WEB3FORMS_KEY } from '../data/social'

const EMPTY = { name: '', email: '', message: '' }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const inputClass =
  'w-full rounded-lg bg-page/60 px-3 py-2 text-sm text-fg placeholder:text-faint ' +
  'ring-1 ring-edge focus:outline-none focus:ring-2 focus:ring-accent/60 transition-shadow'

// Contact form. Static site, so messages go through Web3Forms, which emails
// them to the inbox the access key was created for.
export default function ContactSection() {
  const { t } = useTranslation()
  const [fields, setFields] = useState(EMPTY)
  const [status, setStatus] = useState('idle') // idle | sent | error
  const honeypotRef = useRef(null)

  const valid =
    fields.name.trim() !== '' && EMAIL_PATTERN.test(fields.email.trim()) && fields.message.trim() !== ''

  const update = key => event => {
    setFields(prev => ({ ...prev, [key]: event.target.value }))
    if (status !== 'idle') setStatus('idle')
  }

  // FoldSend animates while this promise is pending, then shows ✓ or "retry".
  const send = async () => {
    if (!valid) throw new Error('invalid')
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: `Portafolio: mensaje de ${fields.name.trim()}`,
        from_name: 'Portafolio',
        name: fields.name.trim(),
        email: fields.email.trim(),
        message: fields.message.trim(),
        botcheck: honeypotRef.current?.checked ?? false,
      }),
    })
    const data = await response.json().catch(() => ({}))
    if (!response.ok || !data.success) throw new Error(data.message || 'send failed')
  }

  return (
    <section className="py-10">
      <Reveal>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-8 items-start">
          <div className="flex flex-col gap-3">
            <h2 className="font-mono text-xs tracking-widest uppercase text-subtle">
              <span className="text-accent">//</span>{' '}
              <DecryptedText
                text={t('contact.label')}
                animateOn="inViewHover"
                sequential
                speed={45}
                scrambleColor="var(--color-accent)"
              />
            </h2>
            <p className="text-fg font-bold text-3xl md:text-4xl leading-tight">{t('contact.title')}</p>
            <p className="text-muted text-sm md:text-base leading-relaxed">{t('contact.subtitle')}</p>
          </div>

          <form
            className="bg-surface rounded-2xl ring-1 ring-edge p-5 md:p-6 flex flex-col gap-4"
            onSubmit={event => event.preventDefault()}
            noValidate
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-fg-soft text-sm font-medium">{t('contact.name')}</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  maxLength={100}
                  value={fields.name}
                  onChange={update('name')}
                  placeholder={t('contact.name_placeholder')}
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-fg-soft text-sm font-medium">{t('contact.email')}</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  maxLength={150}
                  value={fields.email}
                  onChange={update('email')}
                  placeholder={t('contact.email_placeholder')}
                  className={inputClass}
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-fg-soft text-sm font-medium">{t('contact.message')}</span>
              <textarea
                name="message"
                rows={5}
                maxLength={3000}
                value={fields.message}
                onChange={update('message')}
                placeholder={t('contact.message_placeholder')}
                className={`${inputClass} resize-y min-h-28`}
              />
            </label>

            {/* Honeypot: hidden from people, bots tick it and Web3Forms drops the message */}
            <input
              ref={honeypotRef}
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
              <p className="text-sm leading-snug min-h-5" role="status">
                {status === 'sent' && <span className="text-accent">{t('contact.success')}</span>}
                {status === 'error' && (
                  <span className="text-muted">
                    {t('contact.error')}{' '}
                    <a href={`mailto:${EMAIL}`} className="text-fg underline underline-offset-4 decoration-accent/60">
                      {EMAIL}
                    </a>
                  </span>
                )}
              </p>
              <FoldSend
                onSend={send}
                onSuccess={() => {
                  setFields(EMPTY)
                  setStatus('sent')
                }}
                onError={() => setStatus('error')}
                disabled={!valid}
                label={t('contact.send')}
                pendingLabel={t('contact.sending')}
                successLabel={t('contact.sent')}
                retryLabel={t('contact.retry')}
                background="var(--color-accent-lo)"
                color="#ffffff"
                successColor="#ffffff"
                errorColor="#fecaca"
                width={180}
                height={46}
                radius={999}
                className="self-end sm:self-auto shrink-0"
              />
            </div>
          </form>
        </div>
      </Reveal>
    </section>
  )
}
