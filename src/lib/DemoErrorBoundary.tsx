import { Component, type ReactNode } from 'react'
import { STORAGE_KEY } from '@/store/storage'

/**
 * Last line of defense for the showcase: if a render ever throws (say, saved data from an older
 * build), show a way out instead of a white screen. "Reset demo" clears the saved data and reloads.
 */
export class DemoErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  reset = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Storage blocked: the reload still starts from the seed.
    }
    window.location.reload()
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main className="mx-auto max-w-[560px] space-y-4 p-6">
        <h1 className="font-display text-4xl font-extrabold">Something went wrong</h1>
        <p className="text-lg">The saved demo data couldn't be read. Resetting the demo starts it fresh.</p>
        <button type="button" onClick={this.reset} className="chamfer-sm min-h-12 bg-primary px-5 font-semibold text-primary-foreground">
          Reset demo
        </button>
      </main>
    )
  }
}
