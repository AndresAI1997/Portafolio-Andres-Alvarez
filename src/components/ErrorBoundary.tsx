import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback?: (reset: () => void) => ReactNode
}

interface State {
  error: Error | null
}

/**
 * Contiene los errores de render para que un fallo en una sección no deje la
 * página entera en blanco.
 *
 * Tiene que ser una clase: React todavía no expone la captura de errores de
 * render mediante hooks.
 */
export class ErrorBoundary extends Component<Props, State> {
  override state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('[ui] error capturado por ErrorBoundary:', error, info.componentStack)
  }

  private readonly reset = () => this.setState({ error: null })

  override render(): ReactNode {
    if (!this.state.error) return this.props.children
    if (this.props.fallback) return this.props.fallback(this.reset)

    return (
      <div className="error-fallback" role="alert">
        <h2>Algo se rompió</h2>
        <p>Ocurrió un error inesperado en esta sección.</p>
        <button type="button" className="button button--primary" onClick={this.reset}>
          Reintentar
        </button>
      </div>
    )
  }
}
