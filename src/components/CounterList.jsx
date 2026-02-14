import { useState, useMemo } from 'react'

function CounterList({ 
  counters, 
  selectedCounterId, 
  onSelectCounter, 
  onDeleteCounter, 
  onRenameCounter,
  onDuplicateCounter,
  onCreateClick, 
  onClose 
}) {
  const [searchQuery, setSearchQuery] = useState('')

  // Filter counters based on search query
  const filteredCounters = useMemo(() => {
    if (!searchQuery.trim()) {
      return counters
    }

    const query = searchQuery.toLowerCase().trim()
    
    return counters.filter(counter => {
      // Search by name
      const nameMatch = counter.name.toLowerCase().includes(query)
      
      // Search by recent activity
      // Check if counter has history entries in the last 24 hours
      const hasRecentActivity = counter.history && counter.history.length > 0 && (() => {
        const lastEntry = counter.history[counter.history.length - 1]
        if (!lastEntry) return false
        const lastActivityTime = new Date(lastEntry.timestamp)
        const now = new Date()
        const hoursSinceActivity = (now - lastActivityTime) / (1000 * 60 * 60)
        return hoursSinceActivity <= 24
      })()
      
      // Check if query matches "recent" or "active"
      const recentActivityMatch = (query === 'recent' || query === 'active' || query === 'recently') && hasRecentActivity
      
      return nameMatch || recentActivityMatch
    })
  }, [counters, searchQuery])

  return (
    <>
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-30"
        onClick={onClose}
      />
      <div className="fixed left-0 top-0 h-full w-full sm:w-80 bg-gray-800 border-r border-gray-700 z-40 overflow-y-auto overscroll-contain">
        <div className="p-4 sm:p-5 border-b border-gray-700">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl sm:text-2xl font-light text-white tracking-tight">Counters</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white active:text-white transition-colors touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Close"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Search Input */}
          <div className="relative mb-3">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or 'recent'..."
              className="w-full pl-10 pr-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all min-h-[44px]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white transition-colors"
                aria-label="Clear search"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          <button
            onClick={onCreateClick}
            className="w-full px-4 py-2.5 bg-gray-700 hover:bg-gray-600 active:bg-gray-500 text-white rounded-lg transition-colors text-sm sm:text-base font-light border border-gray-600 touch-manipulation min-h-[44px]"
          >
            + New Counter
          </button>
        </div>
        
        <div className="p-2 sm:p-3">
          {filteredCounters.length === 0 ? (
            <div className="text-center py-8">
              <div className="mb-3 flex justify-center">
                <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <p className="text-gray-400 text-sm sm:text-base mb-1">No counters found</p>
              <p className="text-gray-500 text-xs sm:text-sm">
                {searchQuery ? 'Try a different search term' : 'Create a new counter to get started'}
              </p>
            </div>
          ) : (
            filteredCounters.map(counter => (
            <div
              key={counter.id}
              className={`p-3 sm:p-4 mb-2 rounded-lg cursor-pointer transition-all touch-manipulation ${
                selectedCounterId === counter.id
                  ? 'bg-gray-700 border border-gray-600 shadow-md'
                  : 'bg-gray-800 hover:bg-gray-750 active:bg-gray-700 border border-gray-700'
              }`}
              onClick={() => {
                onSelectCounter(counter.id)
                onClose()
              }}
            >
              <div className="flex justify-between items-center">
                <div className="flex-1 min-w-0 pr-2">
                  <div className="text-white font-light text-sm sm:text-base truncate">{counter.name}</div>
                  <div className="text-gray-400 text-xs sm:text-sm mt-1">{counter.value}</div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onRenameCounter(counter.id)
                    }}
                    className="text-gray-500 hover:text-blue-400 active:text-blue-500 transition-colors p-2 touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label="Rename counter"
                    title="Rename"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onDuplicateCounter(counter.id)
                    }}
                    className="text-gray-500 hover:text-green-400 active:text-green-500 transition-colors p-2 touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label="Duplicate counter"
                    title="Duplicate"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </button>
                  {counters.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteCounter(counter.id)
                      }}
                      className="text-gray-500 hover:text-red-400 active:text-red-500 transition-colors p-2 touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center"
                      aria-label="Delete counter"
                      title="Delete"
                    >
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            </div>
            ))
          )}
        </div>
      </div>
    </>
  )
}

export default CounterList

