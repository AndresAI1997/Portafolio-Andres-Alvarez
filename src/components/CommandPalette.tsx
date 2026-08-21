import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CornerDownLeft, FileCode2, Hash, Search, X } from 'lucide-react'

import { useI18n } from '@/context/i18n'
import { projects } from '@shared/content/projects'
import { normalize } from '@shared/lib/projectQuery'

interface Command {
  id: string
  label: string
  hint?: string
  kind: 'section' | 'project'
  run: () => void
}

/**
 * Buscador global estilo paleta de comandos (Ctrl/Cmd + K).
 *
 * Implementa el patrón completo de diálogo accesible: foco al abrir, foco
 * devuelto al cerrar, navegación con flechas y cierre con Escape.
 */
export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [highlighted, setHighlighted] = useState(0)
  const navigate = useNavigate()
  const { t, tr } = useI18n()

  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  // Guardamos quién tenía el foco para devolvérselo al cerrar.
  const previousFocus = useRef<HTMLElement | null>(null)

  const close = useCallback(() => {
    setOpen(false)
    setQuery('')
    setHighlighted(0)
    previousFocus.current?.focus()
  }, [])

  const commands = useMemo<Command[]>(() => {
    const sections: Command[] = (
      [
        ['sobre-mi', t.nav.about],
        ['proyectos', t.nav.projects],
        ['habilidades', t.nav.skills],
        ['experiencia', t.nav.experience],
        ['actividad', t.nav.activity],
        ['contacto', t.nav.contact],
      ] as const
    ).map(([id, label]) => ({
      id: `section:${id}`,
      label,
      kind: 'section',
      run: () => navigate(`/?section=${id}`),
    }))

    const projectCommands: Command[] = projects.map((project) => ({
      id: `project:${project.id}`,
      label: tr(project.title),
      hint: project.tags.join(' · '),
      kind: 'project',
      run: () => navigate(`/proyectos/${project.id}`),
    }))

    return [...sections, ...projectCommands]
  }, [navigate, t, tr])

  const results = useMemo(() => {
    const term = normalize(query)
    if (!term) return commands
    return commands.filter((command) =>
      normalize(`${command.label} ${command.hint ?? ''}`).includes(term),
    )
  }, [commands, query])

  // Atajo global de apertura. Se registra una sola vez y no depende del estado
  // abierto/cerrado para no re-suscribirse en cada pulsación.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        previousFocus.current = document.activeElement as HTMLElement | null
        setOpen((value) => !value)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  // La opción resaltada debe seguir visible al moverse con el teclado.
  useEffect(() => {
    listRef.current
      ?.querySelector('[data-highlighted="true"]')
      ?.scrollIntoView({ block: 'nearest' })
  }, [highlighted])

  if (!open) {
    return (
      <button
        type="button"
        className="palette-trigger"
        onClick={() => {
          previousFocus.current = document.activeElement as HTMLElement | null
          setOpen(true)
        }}
        aria-label={t.palette.open}
      >
        <Search size={16} aria-hidden="true" />
        <span className="palette-trigger__text">{t.palette.placeholder}</span>
        <kbd className="palette-trigger__kbd">Ctrl K</kbd>
      </button>
    )
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setHighlighted((index) => (results.length ? (index + 1) % results.length : 0))
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setHighlighted((index) =>
        results.length ? (index - 1 + results.length) % results.length : 0,
      )
      return
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      const selected = results[highlighted]
      if (selected) {
        selected.run()
        close()
      }
    }
  }

  return (
    <div
      className="palette-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
      onKeyDown={onKeyDown}
    >
      <div className="palette" role="dialog" aria-modal="true" aria-label={t.palette.placeholder}>
        <div className="palette__field">
          <Search size={18} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            className="palette__input"
            value={query}
            placeholder={t.palette.placeholder}
            aria-label={t.palette.placeholder}
            aria-controls="palette-results"
            onChange={(event) => {
              setQuery(event.target.value)
              setHighlighted(0)
            }}
          />
          <button
            type="button"
            className="icon-button"
            onClick={close}
            aria-label={t.palette.close}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        {results.length === 0 ? (
          <p className="palette__empty">{t.palette.empty}</p>
        ) : (
          <ul id="palette-results" className="palette__results" ref={listRef} role="listbox">
            {results.map((command, index) => (
              <li key={command.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={index === highlighted}
                  data-highlighted={index === highlighted}
                  className="palette__item"
                  onMouseEnter={() => setHighlighted(index)}
                  onClick={() => {
                    command.run()
                    close()
                  }}
                >
                  {command.kind === 'section' ? (
                    <Hash size={16} aria-hidden="true" />
                  ) : (
                    <FileCode2 size={16} aria-hidden="true" />
                  )}
                  <span className="palette__label">{command.label}</span>
                  {command.hint && <span className="palette__hint">{command.hint}</span>}
                </button>
              </li>
            ))}
          </ul>
        )}

        <footer className="palette__footer">
          <kbd>↑</kbd>
          <kbd>↓</kbd>
          <span>{t.palette.hint}</span>
          <kbd>
            <CornerDownLeft size={12} aria-hidden="true" />
          </kbd>
          <kbd>Esc</kbd>
        </footer>
      </div>
    </div>
  )
}
