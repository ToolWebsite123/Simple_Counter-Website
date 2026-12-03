// Local-timezone YYYY-MM-DD helpers (prevents UTC midnight date shifts in UTC+/UTC- zones)

export function getLocalDateKey(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date)
  if (Number.isNaN(d.getTime())) return ''
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getLocalDateKeyOffset(daysAgo = 0, baseDate = new Date()) {
  const d = new Date(baseDate)
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() - daysAgo)
  return getLocalDateKey(d)
}

export async function copyToClipboard(text) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false
  const str = String(text ?? '')
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(str)
      return true
    }
  } catch {
    // fall through to textarea fallback
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = str
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    textarea.style.pointerEvents = 'none'
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(textarea)
    return Boolean(ok)
  } catch {
    return false
  }
}

