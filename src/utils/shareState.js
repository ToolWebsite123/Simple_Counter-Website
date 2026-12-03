// Zero-login URL counter state encoding (supports editable & read-only share links)

export function encodeCounterShare(counter, { readonly = false } = {}) {
  try {
    const payload = {
      n: (counter.name || 'Counter').slice(0, 60),
      v: Number(counter.value) || 0,
      st: Number(counter.settings?.step) || 1,
      sv: Number(counter.settings?.startValue) || 0,
      le: Boolean(counter.settings?.limitsEnabled),
      mn: Number(counter.settings?.minValue ?? 0),
      mx: Number(counter.settings?.maxValue ?? 100),
      ac: counter.settings?.accentColor || '#4f46e5',
      bg: counter.settings?.backgroundColor || '#ffffff',
      ro: readonly ? 1 : 0,
    }
    const json = JSON.stringify(payload)
    const bytes = new TextEncoder().encode(json)
    let binary = ''
    bytes.forEach((b) => {
      binary += String.fromCharCode(b)
    })
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  } catch {
    return ''
  }
}

export function decodeCounterShare(encoded) {
  if (!encoded) return null
  try {
    const padded = encoded.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((encoded.length + 3) % 4)
    const binary = atob(padded)
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
    const json = new TextDecoder().decode(bytes)
    const data = JSON.parse(json)
    return {
      name: typeof data.n === 'string' ? data.n : 'Shared Counter',
      value: Number.isFinite(Number(data.v)) ? Number(data.v) : 0,
      readonly: Boolean(data.ro),
      settings: {
        step: Number.isFinite(Number(data.st)) && Number(data.st) !== 0 ? Number(data.st) : 1,
        startValue: Number.isFinite(Number(data.sv)) ? Number(data.sv) : 0,
        limitsEnabled: Boolean(data.le),
        minValue: Number.isFinite(Number(data.mn)) ? Number(data.mn) : 0,
        maxValue: Number.isFinite(Number(data.mx)) ? Number(data.mx) : 100,
        accentColor: typeof data.ac === 'string' ? data.ac : '#4f46e5',
        backgroundColor: typeof data.bg === 'string' ? data.bg : '#ffffff',
      },
    }
  } catch {
    return null
  }
}

export function buildShareUrl(counter, { readonly = false } = {}) {
  if (typeof window === 'undefined') return ''
  const token = encodeCounterShare(counter, { readonly })
  const url = new URL(window.location.href)
  url.searchParams.set('s', token)
  return url.toString()
}

