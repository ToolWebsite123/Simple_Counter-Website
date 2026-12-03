import React from 'react'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, errorMessage: '' }
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected error occurred.',
    }
  }

  componentDidCatch(error, info) {
    console.error('App ErrorBoundary caught an error:', error, info)
  }

  handleReload = () => {
    if (typeof window !== 'undefined') {
      window.location.reload()
    }
  }

  handleResetHome = () => {
    if (typeof window !== 'undefined') {
      window.location.href = '/'
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] dark:bg-[#09090B] text-slate-900 dark:text-zinc-50 p-6">
          <div className="max-w-md w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-lg p-7 text-center space-y-4">
            <div className="w-12 h-12 mx-auto rounded-xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-rose-600 dark:text-rose-400 flex items-center justify-center text-xl font-bold">
              !
            </div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-zinc-50">
              Something went wrong
            </h1>
            <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed">
              Your saved counters in local storage are safe. Reload the page or return home to continue.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleReload}
                className="min-h-[42px] px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm"
              >
                Reload Page
              </button>
              <button
                type="button"
                onClick={this.handleResetHome}
                className="min-h-[42px] px-5 py-2 rounded-xl bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-100 text-sm font-semibold"
              >
                Go Home
              </button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

