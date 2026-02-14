function CounterListButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="absolute top-3 sm:top-4 left-3 sm:left-4 w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gray-800 hover:bg-gray-700 active:bg-gray-600 text-gray-400 hover:text-white transition-all duration-200 border border-gray-700 hover:border-gray-600 flex items-center justify-center z-40 touch-manipulation"
      aria-label="Counter List"
    >
      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>
  )
}

export default CounterListButton

