import { useRef, useState } from 'react'
import { AlertCircle, CheckCircle2, Phone, Send } from 'lucide-react'

import { GithubIcon, LinkedinIcon } from '@/components/BrandIcons'

import { ApiError, api, hasBackend } from '@/api/client'
import { useI18n } from '@/context/i18n'
import { useReveal } from '@/hooks/useReveal'
import { contact } from '@shared/content/site'

type FieldName = 'name' | 'email' | 'message'
type Status = 'idle' | 'sending' | 'sent' | 'error'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function Contact() {
  const { t } = useI18n()
  const [ref, visible] = useReveal<HTMLElement>()

  const [values, setValues] = useState<Record<FieldName, string>>({
    name: '',
    email: '',
    message: '',
  })
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverMessage, setServerMessage] = useState<string | null>(null)
  const summaryRef = useRef<HTMLDivElement>(null)

  /** Validación compartida por el blur de cada campo y por el submit. */
  function validateField(field: FieldName, value: string): string | undefined {
    const trimmed = value.trim()
    if (!trimmed) return t.contact.required
    if (field === 'email' && !EMAIL_PATTERN.test(trimmed)) return t.contact.invalidEmail
    if (field === 'message' && trimmed.length < 10) return t.contact.tooShort
    if (field === 'name' && trimmed.length < 2) return t.contact.tooShort
    return undefined
  }

  function validateAll(): Partial<Record<FieldName, string>> {
    const next: Partial<Record<FieldName, string>> = {}
    for (const field of ['name', 'email', 'message'] as const) {
      const error = validateField(field, values[field])
      if (error) next[field] = error
    }
    return next
  }

  function handleChange(field: FieldName, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }))
    // Sólo re-validamos en vivo un campo que ya estaba en error: corregir
    // mientras se escribe se siente bien, pero marcar error en la primera
    // tecla de un campo vacío es hostil.
    if (errors[field]) {
      setErrors((previous) => ({ ...previous, [field]: validateField(field, value) }))
    }
  }

  function handleBlur(field: FieldName) {
    setTouched((previous) => ({ ...previous, [field]: true }))
    setErrors((previous) => ({ ...previous, [field]: validateField(field, values[field]) }))
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateAll()
    setErrors(nextErrors)
    setTouched({ name: true, email: true, message: true })

    if (Object.keys(nextErrors).length > 0) {
      // Con varios errores, el foco va al resumen: desde ahí se llega a cada
      // campo por enlace, en vez de adivinar cuál falló.
      summaryRef.current?.focus()
      return
    }

    setStatus('sending')
    setServerMessage(null)

    try {
      const form = event.currentTarget
      const honeypot = (form.elements.namedItem('website') as HTMLInputElement | null)?.value ?? ''
      await api.sendContact({ ...values, website: honeypot })
      setStatus('sent')
      setValues({ name: '', email: '', message: '' })
      setTouched({})
    } catch (error) {
      setStatus('error')
      if (error instanceof ApiError && error.code === 'NO_BACKEND') {
        setServerMessage(t.contact.offlineFallback)
      } else if (error instanceof ApiError && error.fields) {
        setErrors(error.fields as Partial<Record<FieldName, string>>)
        setServerMessage(null)
      } else {
        setServerMessage(t.contact.errorGeneric)
      }
    }
  }

  const errorEntries = (['name', 'email', 'message'] as const)
    .filter((field) => touched[field] && errors[field])
    .map((field) => [field, errors[field]!] as const)

  return (
    <section
      className={`section reveal${visible ? ' is-visible' : ''}`}
      id="contacto"
      ref={ref}
      aria-labelledby="titulo-contacto"
    >
      <div className="section__header">
        <h2 id="titulo-contacto" className="section__title">
          <span className="section__marker">07.</span> {t.contact.title}
        </h2>
        <p className="section__subtitle">{t.contact.subtitle}</p>
      </div>

      <div className="contact">
        <form className="contact__form" onSubmit={handleSubmit} noValidate>
          {errorEntries.length > 1 && (
            <div className="callout callout--error" role="alert" tabIndex={-1} ref={summaryRef}>
              <AlertCircle size={18} aria-hidden="true" />
              <div>
                <p>{t.contact.errorSummary}</p>
                <ul>
                  {errorEntries.map(([field, message]) => (
                    <li key={field}>
                      <a href={`#campo-${field}`}>
                        {t.contact[field]}: {message}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <div className="field">
            <label htmlFor="campo-name">{t.contact.name}</label>
            <input
              id="campo-name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(event) => handleChange('name', event.target.value)}
              onBlur={() => handleBlur('name')}
              aria-invalid={Boolean(touched.name && errors.name)}
              aria-describedby={touched.name && errors.name ? 'error-name' : undefined}
              required
            />
            {touched.name && errors.name && (
              <p className="field__error" id="error-name">
                {errors.name}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="campo-email">{t.contact.email}</label>
            <input
              id="campo-email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              value={values.email}
              onChange={(event) => handleChange('email', event.target.value)}
              onBlur={() => handleBlur('email')}
              aria-invalid={Boolean(touched.email && errors.email)}
              aria-describedby={touched.email && errors.email ? 'error-email' : undefined}
              required
            />
            {touched.email && errors.email && (
              <p className="field__error" id="error-email">
                {errors.email}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="campo-message">{t.contact.message}</label>
            <textarea
              id="campo-message"
              name="message"
              rows={5}
              value={values.message}
              onChange={(event) => handleChange('message', event.target.value)}
              onBlur={() => handleBlur('message')}
              aria-invalid={Boolean(touched.message && errors.message)}
              aria-describedby={touched.message && errors.message ? 'error-message' : undefined}
              required
            />
            {touched.message && errors.message && (
              <p className="field__error" id="error-message">
                {errors.message}
              </p>
            )}
          </div>

          {/* Honeypot: invisible para personas, irresistible para bots. */}
          <div className="honeypot" aria-hidden="true">
            <label htmlFor="campo-website">No completar</label>
            <input id="campo-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <button type="submit" className="button button--primary" disabled={status === 'sending'}>
            <Send size={16} aria-hidden="true" />
            {status === 'sending' ? t.contact.sending : t.contact.send}
          </button>

          {/* Los mensajes de resultado se anuncian sin robar el foco. */}
          <div role="status" aria-live="polite" className="contact__status">
            {status === 'sent' && (
              <p className="callout callout--success">
                <CheckCircle2 size={18} aria-hidden="true" />
                {t.contact.success}
              </p>
            )}
            {status === 'error' && serverMessage && (
              <p className="callout callout--warning">
                <AlertCircle size={18} aria-hidden="true" />
                {serverMessage}
              </p>
            )}
          </div>

          {!hasBackend() && <p className="contact__note">{t.contact.offlineFallback}</p>}
        </form>

        <aside className="contact__direct">
          <ul>
            <li>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedinIcon size={18} /> LinkedIn
              </a>
            </li>
            <li>
              <a href={contact.github} target="_blank" rel="noopener noreferrer">
                <GithubIcon size={18} /> GitHub
              </a>
            </li>
            <li>
              <a href={contact.phoneHref}>
                <Phone size={18} aria-hidden="true" /> {contact.phone}
              </a>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  )
}
