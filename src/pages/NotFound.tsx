import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

import { useI18n } from '@/context/i18n'

export default function NotFound() {
  const { t } = useI18n()

  return (
    <div className="section not-found">
      <p className="not-found__code" aria-hidden="true">
        404
      </p>
      <h1 className="not-found__title">{t.notFound.title}</h1>
      <p className="not-found__text">{t.notFound.text}</p>
      <Link className="button button--primary" to="/">
        <Home size={16} aria-hidden="true" />
        {t.notFound.back}
      </Link>
    </div>
  )
}
