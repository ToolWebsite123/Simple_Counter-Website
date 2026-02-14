import { useMemo, useEffect } from 'react'

function CounterHistory({ counter, onClose }) {
  const stats = useMemo(() => {
    if (!counter.history || counter.history.length === 0) {
      return {
        totalIncrements: 0,
        totalDecrements: 0,
        totalResets: 0,
        lastResetTime: null
      }
    }

    const increments = counter.history.filter(h => h.action === 'increment').length
    const decrements = counter.history.filter(h => h.action === 'decrement').length
    const resets = counter.history.filter(h => h.action === 'reset')
    const lastReset = resets.length > 0 ? resets[resets.length - 1] : null

    return {
      totalIncrements: increments,
      totalDecrements: decrements,
      totalResets: resets.length,
      lastResetTime: lastReset ? lastReset.timestamp : null
    }
  }, [counter.history])

  const formatDate = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleString()
  }

  const formatTimeAgo = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`
    return formatDate(timestamp)
  }

  const getActionLabel = (action) => {
    switch (action) {
      case 'increment': return '+1'
      case 'decrement': return '-1'
      case 'reset': return 'Reset'
      default: return action
    }
  }

  const getActionColor = (action) => {
    switch (action) {
      case 'increment': return 'text-green-400'
      case 'decrement': return 'text-red-400'
      case 'reset': return 'text-yellow-400'
      default: return 'text-gray-400'
    }
  }

  const recentHistory = counter.history 
    ? [...counter.history].reverse().slice(0, 20) // Show last 20 entries
    : []

  const exportToCSV = () => {
    if (!counter.history || counter.history.length === 0) {
      alert('No history to export')
      return
    }

    // CSV Headers
    const headers = ['Action', 'Old Value', 'New Value', 'Timestamp', 'Date & Time']
    
    // CSV Rows
    const rows = counter.history.map(entry => {
      const date = new Date(entry.timestamp)
      const formattedDate = date.toLocaleString()
      return [
        entry.action,
        entry.oldValue,
        entry.newValue,
        entry.timestamp,
        formattedDate
      ]
    })

    // Create CSV content
    const csvContent = [
      // Counter Info
      `Counter Name,${counter.name}`,
      `Current Value,${counter.value}`,
      '',
      // Statistics
      'Statistics',
      `Total Increments,${stats.totalIncrements}`,
      `Total Decrements,${stats.totalDecrements}`,
      `Total Resets,${stats.totalResets}`,
      `Last Reset,${stats.lastResetTime ? new Date(stats.lastResetTime).toLocaleString() : 'Never'}`,
      '',
      // History Headers
      headers.join(','),
      // History Rows
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n')

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    
    link.setAttribute('href', url)
    link.setAttribute('download', `${counter.name}_history_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  return (
    <div 
      className="fixed inset-0 bg-black flex items-center justify-center z-50 p-4 sm:p-6 overscroll-contain"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose()
        }
      }}
    >
      <div className="bg-black/80 backdrop-blur-xl rounded-3xl border border-white/10 p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-[0_0_40px_rgba(255,255,255,0.05)] overscroll-contain">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-2 mb-8">
          <h2 className="text-2xl sm:text-3xl font-light text-white tracking-tight">History & Stats</h2>
          <div className="flex gap-3 items-center w-full sm:w-auto">
            {counter.history && counter.history.length > 0 && (
              <button
                onClick={exportToCSV}
                className="px-4 sm:px-5 py-2.5 sm:py-3 bg-white/5 hover:bg-white/10 active:bg-white/15 backdrop-blur-sm text-white rounded-xl transition-all duration-200 text-sm sm:text-base font-light border border-white/10 hover:border-white/20 flex items-center gap-2 touch-manipulation min-h-[44px] flex-1 sm:flex-initial shadow-md hover:shadow-lg active:scale-95"
                aria-label="Export to CSV"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Export CSV</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white active:text-white transition-colors touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-white/5"
              aria-label="Close"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mb-8">
          <h3 className="text-base sm:text-lg font-light text-white mb-5 tracking-tight">Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-white/10">
              <div className="text-gray-400 text-xs sm:text-sm mb-2 font-light">Total Increments</div>
              <div className="text-xl sm:text-2xl font-light text-green-400">{stats.totalIncrements}</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-white/10">
              <div className="text-gray-400 text-xs sm:text-sm mb-2 font-light">Total Decrements</div>
              <div className="text-xl sm:text-2xl font-light text-red-400">{stats.totalDecrements}</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-white/10">
              <div className="text-gray-400 text-xs sm:text-sm mb-2 font-light">Total Resets</div>
              <div className="text-xl sm:text-2xl font-light text-yellow-400">{stats.totalResets}</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-white/10">
              <div className="text-gray-400 text-xs sm:text-sm mb-2 font-light">Last Reset</div>
              <div className="text-xs sm:text-sm font-light text-gray-300 leading-tight">
                {stats.lastResetTime ? formatTimeAgo(stats.lastResetTime) : 'Never'}
              </div>
            </div>
          </div>
        </div>

        {/* History Section */}
        <div>
          <h3 className="text-base sm:text-lg font-light text-white mb-5 tracking-tight">Recent History</h3>
          {recentHistory.length === 0 ? (
            <div className="text-center py-12">
              <div className="mb-4 flex justify-center">
                <svg className="w-16 h-16 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-gray-400 text-sm sm:text-base mb-2">No history yet</p>
              <p className="text-gray-500 text-xs sm:text-sm">
                Start using the counter to see your activity history here
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentHistory.map((entry) => (
                <div
                  key={entry.id}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className={`text-base sm:text-lg font-light ${getActionColor(entry.action)} whitespace-nowrap`}>
                      {getActionLabel(entry.action)}
                    </div>
                    <div className="text-gray-300 text-sm sm:text-base truncate">
                      {entry.oldValue} → {entry.newValue}
                    </div>
                  </div>
                  <div className="text-gray-400 text-xs sm:text-sm whitespace-nowrap">
                    {formatTimeAgo(entry.timestamp)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CounterHistory

