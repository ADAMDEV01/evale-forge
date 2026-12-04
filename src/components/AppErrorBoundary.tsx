import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'

interface AppErrorBoundaryProps {
  children: ReactNode
}

interface AppErrorBoundaryState {
  hasError: boolean
}

export class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  state: AppErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Unhandled EvalForge UI error', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="auth-page">
          <section className="auth-card" role="alert" aria-labelledby="app-error-title">
            <div className="auth-brand"><span className="brand-mark"><span /></span><span className="brand-name">eval<span>forge</span></span></div>
            <p className="eyebrow">WORKSPACE RECOVERY</p>
            <h1 id="app-error-title">EvalForge couldn’t load</h1>
            <p className="auth-description">Something unexpected happened while opening the workspace. Your account and saved data have not been changed.</p>
            <a className="button button-primary button-md" href="/login">Return to sign in</a>
            <button className="button button-secondary button-md" type="button" onClick={() => window.location.reload()}>Reload EvalForge</button>
          </section>
        </main>
      )
    }

    return this.props.children
  }
}
