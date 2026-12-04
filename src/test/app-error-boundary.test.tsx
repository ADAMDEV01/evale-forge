import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { AppErrorBoundary } from '../components/AppErrorBoundary'

function BrokenWorkspace(): never {
  throw new Error('Unexpected render failure')
}

describe('AppErrorBoundary', () => {
  it('shows a recovery screen with a sign-in route for unexpected render errors', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined)

    render(
      <AppErrorBoundary>
        <BrokenWorkspace />
      </AppErrorBoundary>,
    )

    expect(screen.getByRole('heading', { name: 'EvalForge couldn’t load' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Return to sign in' })).toHaveAttribute('href', '/login')
    consoleError.mockRestore()
  })
})
