// Export counter history & stats to CSV, Excel (.xls), and formatted PDF print view
import { TRANSLATIONS, NUMBER_LOCALES, localizeCounterName, formatLocaleNumber } from '../i18n/translations'

function escapeCsv(val) {
  const str = String(val ?? '')
  return `"${str.replace(/"/g, '""')}"`
}

function escapeXml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function safeFileSlug(name) {
  return (name || 'counter').replace(/[^a-z0-9_-]/gi, '_').slice(0, 40) || 'counter'
}

function getExportHelpers(lang = 'en') {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en
  const t = (key) => dict[key] ?? TRANSLATIONS.en[key] ?? key
  const locale = NUMBER_LOCALES[lang] || undefined
  const formatAction = (action) => {
    if (action === 'increment') return t('increment')
    if (action === 'decrement') return t('decrement')
    if (action === 'reset') return t('reset')
    if (action === 'undo') return t('undo')
    if (action === 'redo') return t('redo')
    if (action === 'checkpoint') return t('checkpointLabel')
    if (action === 'set') return t('exportActionSet')
    return action
  }
  return { t, locale, formatAction, dir: lang === 'ar' ? 'rtl' : 'ltr' }
}

export function exportHistoryCSV(counter, stats, { lang = 'en' } = {}) {
  const { t, locale, formatAction } = getExportHelpers(lang)
  const displayName = localizeCounterName(counter.name, lang)

  const rows = (counter.history || []).map((entry) => [
    formatAction(entry.action),
    entry.oldValue,
    entry.newValue,
    entry.newValue - entry.oldValue,
    entry.timestamp,
    new Date(entry.timestamp).toLocaleString(locale),
  ])

  const lines = [
    [t('counterName'), displayName].map(escapeCsv).join(','),
    [t('currentValue'), counter.value].map(escapeCsv).join(','),
    [t('exportExportedAt'), new Date().toLocaleString(locale)].map(escapeCsv).join(','),
    '',
    [t('exportStatistics'), t('exportValue')].map(escapeCsv).join(','),
    [t('statIncrements'), stats.totalIncrements].map(escapeCsv).join(','),
    [t('statDecrements'), stats.totalDecrements].map(escapeCsv).join(','),
    [t('exportTotalResets'), stats.totalResets].map(escapeCsv).join(','),
    [t('statPaceCpm'), stats.cpm].map(escapeCsv).join(','),
    '',
    [t('exportAction'), t('exportOldValue'), t('exportNewValue'), t('exportDelta'), t('exportTimestamp'), t('exportDateTime')]
      .map(escapeCsv)
      .join(','),
    ...rows.map((r) => r.map(escapeCsv).join(',')),
  ]

  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
  const dateStr = new Date().toISOString().split('T')[0]
  triggerDownload(blob, `${safeFileSlug(counter.name)}_history_${dateStr}.csv`)
}

export function exportHistoryExcel(counter, stats, { lang = 'en' } = {}) {
  const { t, locale, formatAction } = getExportHelpers(lang)
  const displayName = localizeCounterName(counter.name, lang)

  const historyRows = (counter.history || [])
    .map(
      (entry) => `
      <Row>
        <Cell><Data ss:Type="String">${escapeXml(formatAction(entry.action))}</Data></Cell>
        <Cell><Data ss:Type="Number">${Number(entry.oldValue) || 0}</Data></Cell>
        <Cell><Data ss:Type="Number">${Number(entry.newValue) || 0}</Data></Cell>
        <Cell><Data ss:Type="Number">${(Number(entry.newValue) || 0) - (Number(entry.oldValue) || 0)}</Data></Cell>
        <Cell><Data ss:Type="String">${escapeXml(new Date(entry.timestamp).toLocaleString(locale))}</Data></Cell>
      </Row>`
    )
    .join('')

  const workbook = `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
  xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
  <Worksheet ss:Name="${escapeXml(t('exportSummarySheet'))}">
    <Table>
      <Row><Cell><Data ss:Type="String">${escapeXml(t('counterName'))}</Data></Cell><Cell><Data ss:Type="String">${escapeXml(displayName)}</Data></Cell></Row>
      <Row><Cell><Data ss:Type="String">${escapeXml(t('currentValue'))}</Data></Cell><Cell><Data ss:Type="Number">${Number(counter.value) || 0}</Data></Cell></Row>
      <Row><Cell><Data ss:Type="String">${escapeXml(t('statIncrements'))}</Data></Cell><Cell><Data ss:Type="Number">${stats.totalIncrements}</Data></Cell></Row>
      <Row><Cell><Data ss:Type="String">${escapeXml(t('statDecrements'))}</Data></Cell><Cell><Data ss:Type="Number">${stats.totalDecrements}</Data></Cell></Row>
      <Row><Cell><Data ss:Type="String">${escapeXml(t('exportTotalResets'))}</Data></Cell><Cell><Data ss:Type="Number">${stats.totalResets}</Data></Cell></Row>
      <Row><Cell><Data ss:Type="String">${escapeXml(t('statPaceCpm'))}</Data></Cell><Cell><Data ss:Type="Number">${Number(stats.cpm) || 0}</Data></Cell></Row>
    </Table>
  </Worksheet>
  <Worksheet ss:Name="${escapeXml(t('history'))}">
    <Table>
      <Row>
        <Cell><Data ss:Type="String">${escapeXml(t('exportAction'))}</Data></Cell>
        <Cell><Data ss:Type="String">${escapeXml(t('exportOldValue'))}</Data></Cell>
        <Cell><Data ss:Type="String">${escapeXml(t('exportNewValue'))}</Data></Cell>
        <Cell><Data ss:Type="String">${escapeXml(t('exportDelta'))}</Data></Cell>
        <Cell><Data ss:Type="String">${escapeXml(t('exportDateTime'))}</Data></Cell>
      </Row>
      ${historyRows}
    </Table>
  </Worksheet>
</Workbook>`

  const blob = new Blob([workbook], { type: 'application/vnd.ms-excel;charset=utf-8;' })
  const dateStr = new Date().toISOString().split('T')[0]
  triggerDownload(blob, `${safeFileSlug(counter.name)}_report_${dateStr}.xls`)
}

export function exportHistoryPDF(counter, stats, { lang = 'en' } = {}) {
  const { t, locale, formatAction, dir } = getExportHelpers(lang)
  const displayName = localizeCounterName(counter.name, lang)

  const rowsHtml = [...(counter.history || [])]
    .reverse()
    .slice(0, 100)
    .map(
      (e) => `
      <tr>
        <td>${escapeXml(formatAction(e.action))}</td>
        <td>${escapeXml(formatLocaleNumber(e.oldValue, lang))}</td>
        <td>${escapeXml(formatLocaleNumber(e.newValue, lang))}</td>
        <td>${escapeXml(new Date(e.timestamp).toLocaleString(locale))}</td>
      </tr>`
    )
    .join('')

  const win = window.open('', '_blank', 'width=850,height=700')
  if (!win) {
    window.print()
    return
  }

  win.document.write(`<!doctype html>
<html lang="${escapeXml(lang)}" dir="${dir}">
<head>
  <title>${escapeXml(displayName)} - ${escapeXml(t('exportReportTitle'))} | Number-Counter.com</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #0f172a; padding: 32px; max-width: 780px; margin: 0 auto; }
    h1 { margin: 0 0 4px; font-size: 24px; }
    .meta { color: #64748b; font-size: 13px; margin-bottom: 24px; }
    .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 24px; }
    .card { border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px; }
    .card-label { font-size: 12px; color: #64748b; }
    .card-val { font-size: 22px; font-weight: 700; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { text-align: start; padding: 8px 10px; border-bottom: 1px solid #e2e8f0; }
    th { background: #f8fafc; font-weight: 600; }
    .footer { margin-top: 28px; font-size: 12px; color: #94a3b8; text-align: center; }
  </style>
</head>
<body>
  <h1>${escapeXml(displayName)}: ${escapeXml(t('exportReportTitle'))}</h1>
  <div class="meta">${escapeXml(t('exportGeneratedOn'))} ${escapeXml(new Date().toLocaleString(locale))} · Number-Counter.com</div>
  <div class="grid">
    <div class="card"><div class="card-label">${escapeXml(t('currentValue'))}</div><div class="card-val">${escapeXml(formatLocaleNumber(counter.value, lang))}</div></div>
    <div class="card"><div class="card-label">${escapeXml(t('statIncrements'))}</div><div class="card-val">${escapeXml(formatLocaleNumber(stats.totalIncrements, lang))}</div></div>
    <div class="card"><div class="card-label">${escapeXml(t('statDecrements'))}</div><div class="card-val">${escapeXml(formatLocaleNumber(stats.totalDecrements, lang))}</div></div>
    <div class="card"><div class="card-label">${escapeXml(t('statPaceCpm'))}</div><div class="card-val">${escapeXml(stats.cpm)}</div></div>
  </div>
  <table>
    <thead><tr><th>${escapeXml(t('exportAction'))}</th><th>${escapeXml(t('exportFrom'))}</th><th>${escapeXml(t('exportTo'))}</th><th>${escapeXml(t('exportDateTime'))}</th></tr></thead>
    <tbody>${rowsHtml || `<tr><td colspan="4">${escapeXml(t('noMatchingActivity'))}</td></tr>`}</tbody>
  </table>
  <div class="footer">https://www.number-counter.com/</div>
  <script>window.onload = function () { window.print(); };</script>
</body>
</html>`)
  win.document.close()
}

