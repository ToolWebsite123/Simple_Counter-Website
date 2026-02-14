import { useState, useEffect } from 'react'

function CreateCounterModal({ onClose, onCreate }) {
  const [counterName, setCounterName] = useState('')

  const handleCreate = () => {
    if (!counterName.trim()) {
      alert('Please enter a counter name')
      return
    }
    onCreate(counterName)
    setCounterName('')
    onClose()
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleCreate()
    }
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
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 sm:p-6 overscroll-contain"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose()
        }
      }}
    >
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-5 sm:p-6 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl overscroll-contain">
        <h2 className="text-xl sm:text-2xl font-light text-white mb-4 sm:mb-5 tracking-tight">Create New Counter</h2>
        <input
          type="text"
          value={counterName}
          onChange={(e) => setCounterName(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Counter name"
          className="w-full px-4 py-2.5 bg-gray-900 border border-gray-700 rounded-lg text-white text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all mb-4 sm:mb-5 min-h-[44px]"
          autoFocus
        />
        <div className="flex gap-3 justify-end">
          <button
            onClick={() => {
              setCounterName('')
              onClose()
            }}
            className="px-4 sm:px-5 py-2 bg-gray-700 hover:bg-gray-600 active:bg-gray-500 text-white rounded-lg transition-colors text-sm sm:text-base touch-manipulation min-h-[44px]"
          >
            Cancel
          </button>
          <button
            onClick={handleCreate}
            className="px-4 sm:px-5 py-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-lg transition-colors text-sm sm:text-base touch-manipulation min-h-[44px]"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  )
}

export default CreateCounterModal

