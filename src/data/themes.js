export const THEMES = [
  {
    id: 'pure-light',
    name: 'Pure White',
    mode: 'light',
    backgroundColor: '#ffffff',
    surfaceColor: '#f8fafc',
    accentColor: '#2563eb',
    textColor: '#0f172a',
  },
  {
    id: 'alabaster',
    name: 'Soft Slate',
    mode: 'light',
    backgroundColor: '#f1f5f9',
    surfaceColor: '#ffffff',
    accentColor: '#2563eb',
    textColor: '#0f172a',
  },
  {
    id: 'forest',
    name: 'Sage Mint',
    mode: 'light',
    backgroundColor: '#ecfdf5',
    surfaceColor: '#ffffff',
    accentColor: '#059669',
    textColor: '#064e3b',
  },
  {
    id: 'sky-mist',
    name: 'Sky Mist',
    mode: 'light',
    backgroundColor: '#f0f9ff',
    surfaceColor: '#ffffff',
    accentColor: '#0284c7',
    textColor: '#0c4a6e',
  },
  {
    id: 'paper',
    name: 'Warm Ivory',
    mode: 'light',
    backgroundColor: '#fffbeb',
    surfaceColor: '#ffffff',
    accentColor: '#d97706',
    textColor: '#1c1917',
  },
  {
    id: 'lavender',
    name: 'Soft Iris',
    mode: 'light',
    backgroundColor: '#f5f3ff',
    surfaceColor: '#ffffff',
    accentColor: '#7c3aed',
    textColor: '#2e1065',
  },
  {
    id: 'blush',
    name: 'Rose Petal',
    mode: 'light',
    backgroundColor: '#fff1f2',
    surfaceColor: '#ffffff',
    accentColor: '#e11d48',
    textColor: '#4c0519',
  },
  {
    id: 'midnight',
    name: 'Midnight Dark',
    mode: 'dark',
    backgroundColor: '#0f172a',
    surfaceColor: '#1e293b',
    accentColor: '#818cf8',
    textColor: '#f8fafc',
  },
  {
    id: 'emerald',
    name: 'Emerald Night',
    mode: 'dark',
    backgroundColor: '#052e16',
    surfaceColor: '#064e3b',
    accentColor: '#34d399',
    textColor: '#ecfdf5',
  },
  {
    id: 'obsidian',
    name: 'Obsidian',
    mode: 'dark',
    backgroundColor: '#111827',
    surfaceColor: '#1f2937',
    accentColor: '#a78bfa',
    textColor: '#f9fafb',
  },
]

export const FONT_SIZES = [
  { id: 'sm', label: 'S', className: 'text-6xl sm:text-7xl md:text-8xl' },
  { id: 'md', label: 'M', className: 'text-7xl sm:text-8xl md:text-9xl' },
  { id: 'lg', label: 'L', className: 'text-8xl sm:text-9xl md:text-[11rem]' },
  { id: 'xl', label: 'XL', className: 'text-8xl sm:text-[10rem] md:text-[13rem]' },
  { id: 'auto', label: 'Auto', className: 'auto' },
]

export function isLightColor(hexColor) {
  const bg = hexColor || '#ffffff'
  try {
    let hex = bg.replace('#', '')
    if (hex.length === 3) {
      hex = hex.split('').map((c) => c + c).join('')
    }
    if (hex.length !== 6) return true
    const r = parseInt(hex.substring(0, 2), 16)
    const g = parseInt(hex.substring(2, 4), 16)
    const b = parseInt(hex.substring(4, 6), 16)
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
    return luminance > 0.55
  } catch {
    return true
  }
}
