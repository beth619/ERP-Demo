import { useState } from 'react'
import { BarChart3, Download, FileSpreadsheet, FileText, MoreHorizontal, Search } from 'lucide-react'
import { reportsData } from '../mock/data'
import { KpiCard, StatusPill, type IconTone, type PillTone } from '../components/Ui'

const KPI_ICONS = [FileSpreadsheet, BarChart3, Download]

const STATUS_TONE: Record<string, PillTone> = {
  Ready: 'green',
  Generating: 'amber',
}

export default function ReportsAnalytics() {
  const [search, setSearch] = useState('')

  const filtered = reportsData.reports.filter((r) => {
    const q = search.trim().toLowerCase()
    if (!q) return true
    return (
      r.id.toLowerCase().includes(q) ||
      r.name.toLowerCase().includes(q) ||
      r.module.toLowerCase().includes(q) ||
      r.owner.toLowerCase().includes(q)
    )
  })

  return (
    <>
      <div className="page-header">
        <div className="page-title-group">
          <h1 className="page-title">Reports &amp; Analytics</h1>
          <p className="page-subtitle">Scheduled executive packs, store variance digests, and export logs</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-primary">
            <FileText size={15} />
            Generate Report
          </button>
        </div>
      </div>

      <div className="grid-3">
        {reportsData.kpis.map((kpi, idx) => {
          const Icon = KPI_ICONS[idx % KPI_ICONS.length]
          return (
            <KpiCard
              key={kpi.label}
              label={kpi.label}
              value={kpi.value}
              change={kpi.change}
              icon={<Icon size={19} />}
              tone={kpi.tone as IconTone}
            />
          )
        })}
      </div>

      <div className="card card-flush">
        <div className="table-toolbar">
          <div className="toolbar-left">
            <h2 className="card-title">Generated Reports</h2>
          </div>
          <div className="toolbar-right">
            <div className="table-search">
              <Search size={14} className="table-search-icon" />
              <input
                type="text"
                className="table-search-input"
                placeholder="Search reports..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button type="button" className="btn btn-secondary btn-sm">
              <Download size={14} />
              Export
            </button>
          </div>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Report ID</th>
                <th>Report Name</th>
                <th>Module</th>
                <th>Period</th>
                <th>Owner</th>
                <th>Generated</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.map((rpt) => (
                <tr key={rpt.id}>
                  <td className="cell-strong">{rpt.id}</td>
                  <td className="cell-strong">{rpt.name}</td>
                  <td>{rpt.module}</td>
                  <td>{rpt.period}</td>
                  <td>{rpt.owner}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>{rpt.generated}</td>
                  <td>
                    <StatusPill label={rpt.status} tone={STATUS_TONE[rpt.status] ?? 'grey'} />
                  </td>
                  <td>
                    <button type="button" className="row-menu-btn" aria-label="Row actions">
                      <MoreHorizontal size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
