// Export counter history & stats to CSV, Excel (.xls), and formatted PDF print view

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
  return (name || 'counter').replace(/[^a-z0-9_-]/gi, '_').slice(0, 40)
}

export function exportHistoryCSV(counter, stats) {
  const rows = (counter.history || []).map((entry) => [
    entry.action,
    entry.oldValue,
    entry.newValue,
    entry.newValue - entry.oldValue,
    entry.timestamp,
    new Date(entry.timestamp).toLocaleString(),
  ])

  const lines = [
    ['Counter Name', counter.name].map(escapeCsv).join(','),
    ['Current Value', counter.value].map(escapeCsv).join(','),
    ['Exported At', new Date().toLocaleString()].map(escapeCsv).join(','),
    '',
    ['Statistics', 'Value'].map(escapeCsv).join(','),
    ['Total Increments', stats.totalIncrements].map(escapeCsv).join(','),
    ['Total Decrements', stats.totalDecrements].map(escapeCsv).join(','),
    ['Total Resets', stats.totalResets].map(escapeCsv).join(','),
    ['Counts Per Minute (Active)', stats.cpm].map(escapeCsv).join(','),
    '',
    ['Action', 'Old Value', 'New Value', 'Delta', 'ISO Timestamp', 'Local Date & Time'].map(escapeCsv).join(','),
    ...rows.map((r) => r.map(escapeCsv).join(',')),
  ]

  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
  const dateStr = new Date().toISOString().split('T')[0]
  triggerDownload(blob, `${safeFileSlug(counter.name)}_history_${dateStr}.csv`)
}

export function exportHistoryExcel(counter, stats) {
  const historyRows = (counter.history || [])
    .map(
      (entry) => `
      <Row>
        <Cell><Data ss:Type="String">${escapeXml(entry.action)}</Data></Cell>
        <Cell><Data ss:Type="Number">${Number(entry.oldValue) || 0}</Data></Cell>
        <Cell><Data ss:Type="Number">${Number(entry.newValue) || 0}</Data></Cell>
        <Cell><Data ss:Type="Number">${(Number(entry.newValue) || 0) - (Number(entry.oldValue) || 0)}</Data></Cell>
        <Cell><Data ss:Type="String">${escapeXml(new Date(entry.timestamp).toLocaleString())}</Data></Cell>
      </Row>`
    )
    .join('')

  const workbook = `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
  xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
  <Worksheet ss:Name="Summary">
    <Table>
      <Row><Cell><Data ss:Type="String">Counter Name</Data></Cell><Cell><Data ss:Type="String">${escapeXml(counter.name)}</Data></Cell></Row>
      <Row><Cell><Data ss:Type="String">Current Value</Data></Cell><Cell><Data ss:Type="Number">${Number(counter.value) || 0}</Data></Cell></Row>
      <Row><Cell><Data ss:Type="String">Total Increments</Data></Cell><Cell><Data ss:Type="Number">${stats.totalIncrements}</Data></Cell></Row>
      <Row><Cell><Data ss:Type="String">Total Decrements</Data></Cell><Cell><Data ss:Type="Number">${stats.totalDecrements}</Data></Cell></Row>
      <Row><Cell><Data ss:Type="String">Total Resets</Data></Cell><Cell><Data ss:Type="Number">${stats.totalResets}</Data></Cell></Row>
      <Row><Cell><Data ss:Type="String">Counts Per Minute</Data></Cell><Cell><Data ss:Type="Number">${Number(stats.cpm) || 0}</Data></Cell></Row>
    </Table>
  </Worksheet>
  <Worksheet ss:Name="History">
    <Table>
      <Row>
        <Cell><Data ss:Type="String">Action</Data></Cell>
        <Cell><Data ss:Type="String">Old Value</Data></Cell>
        <Cell><Data ss:Type="String">New Value</Data></Cell>
        <Cell><Data ss:Type="String">Delta</Data></Cell>
        <Cell><Data ss:Type="String">Date &amp; Time</Data></Cell>
      </Row>
      ${historyRows}
    </Table>
  </Worksheet>
</Workbook>`

  const blob = new Blob([workbook], { type: 'application/vnd.ms-excel;charset=utf-8;' })
  const dateStr = new Date().toISOString().split('T')[0]
  triggerDownload(blob, `${safeFileSlug(counter.name)}_report_${dateStr}.xls`)
}

export function exportHistoryPDF(counter, stats) {
  const rowsHtml = [...(counter.history || [])]
    .reverse()
    .slice(0, 100)
    .map(
      (e) => `
      <tr>
        <td>${escapeXml(e.action)}</td>
        <td>${escapeXml(e.oldValue)}</td>
        <td>${escapeXml(e.newValue)}</td>
        <td>${escapeXml(new Date(e.timestamp).toLocaleString())}</td>
      </tr>`
    )
    .join('')

  const win = window.open('', '_blank', 'width=850,height=700')
  if (!win) {
    window.print()
    return
  }

  win.document.write(`<!doctype html>
<html>
<head>
  <title>${escapeXml(counter.name)} – Counter Report | Number-Counter.com</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #0f172a; padding: 32px; max-width: 780px; margin: 0 auto; }
    h1 { margin: 0 0 4px; font-size: 24px; }
    .meta { color: #64748b; font-size: 13px; margin-bottom: 24px; }
    .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 24px; }
    .card { border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px; }
    .card-label { font-size: 12px; color: #64748b; }
    .card-val { font-size: 22px; font-weight: 700; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid #e2e8f0; }
    th { background: #f8fafc; font-weight: 600; }
    .footer { margin-top: 28px; font-size: 12px; color: #94a3b8; text-align: center; }
  </style>
</head>
<body>
  <h1>${escapeXml(counter.name)} — Activity Report</h1>
  <div class="meta">Generated on ${escapeXml(new Date().toLocaleString())} via Number-Counter.com</div>
  <div class="grid">
    <div class="card"><div class="card-label">Current Value</div><div class="card-val">${escapeXml(counter.value)}</div></div>
    <div class="card"><div class="card-label">Total Increments</div><div class="card-val">${stats.totalIncrements}</div></div>
    <div class="card"><div class="card-label">Total Decrements</div><div class="card-val">${stats.totalDecrements}</div></div>
    <div class="card"><div class="card-label">Counts / Min</div><div class="card-val">${escapeXml(stats.cpm)}</div></div>
  </div>
  <table>
    <thead><tr><th>Action</th><th>From</th><th>To</th><th>Date &amp; Time</th></tr></thead>
    <tbody>${rowsHtml || '<tr><td colspan="4">No history entries yet.</td></tr>'}</tbody>
  </table>
  <div class="footer">https://www.number-counter.com/</div>
  <script>window.onload = function () { window.print(); };</script>
</body>
</html>`)
  win.document.close()
}

