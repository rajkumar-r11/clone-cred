import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = { children: ReactNode }
type State = { error: Error | null }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('App error:', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-cred-black px-6 text-center text-cred-cream">
          <h1 className="font-display text-2xl font-bold">Something went wrong</h1>
          <p className="mt-3 max-w-md text-sm text-cred-muted">
            {this.state.error.message}
          </p>
          <button
            type="button"
            className="mt-6 rounded border border-cred-cream px-6 py-2 text-sm"
            onClick={() => window.location.reload()}
          >
            Reload page
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
