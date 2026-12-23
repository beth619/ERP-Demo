import { useState } from 'react'
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Download,
  Eye,
  FileBarChart,
  FolderKanban,
  Layers,
  MoreHorizontal,
  Search,
} from 'lucide-react'
import { projectsData } from '../mock/data'
import { KpiCard, StatusPill, type IconTone, type PillTone } from '../components/Ui'

const KPI_ICONS = [FolderKanban, CheckCircle2, AlertTriangle, Layers]

const STATUS_TONE: Record<string, PillTone> = {
  'On Track': 'green',
  Delayed: 'amber',
  Completed: 'green',
}

export default function Projects() {
  const [search, setSearch] = useState('')

  const filtered = projectsData.rows.filter((r) => {
    const q = search.trim().toLowerCase()
    if (!q) return true
    return (
      r.code.toLowerCase().includes(q) ||
      r.name.toLowerCase().includes(q) ||
      r.client.toLowerCase().includes(q) ||
      r.location.toLowerCase().includes(q) ||
      r.manager.toLowerCase().includes(q)
    )
  })

  return (
    <>
      <div className="page-header">
        <div className="page-title-group">
          <h1 className="page-title">Project Management</h1>
          <p className="page-subtitle">Schedule baselines, client sites, and contract progress tracking</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-secondary">
            <Eye size={15} />
            View Details
          </button>
          <button type="button" className="btn btn-secondary">
            <Calendar size={15} />
            View Schedule
          </button>
          <button type="button" className="btn btn-primary">
            <FileBarChart size={15} />
            Generate Report
          </button>
        </div>
      </div>

      <div className="grid-4">
        {projectsData.kpis.map((kpi, idx) => {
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
            <h2 className="card-title">All Projects</h2>
          </div>
          <div className="toolbar-right">
            <div className="table-search">
              <Search size={14} className="table-search-icon" />
              <input
                type="text"
                className="table-search-input"
                placeholder="Search projects..."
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
                <th>Project Code</th>
                <th>Project Name</th>
                <th>Client</th>
                <th>Location</th>
                <th>Status</th>
                <th>Progress</th>
                <th className="th-right">Value (units)</th>
                <th>Target Date</th>
                <th>Manager</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row.code}>
                  <td className="cell-strong">{row.code}</td>
                  <td className="cell-strong">{row.name}</td>
                  <td>{row.client}</td>
                  <td>{row.location}</td>
                  <td>
                    <StatusPill label={row.status} tone={STATUS_TONE[row.status] ?? 'grey'} />
                  </td>
                  <td>
                    <div className="progress-cell">
                      <div className="progress-track">
                        <div
                          className={`progress-fill ${row.status === 'On Track' ? 'green' : row.status === 'Completed' ? 'blue' : 'amber'}`}
                          style={{ width: `${row.progress}%` }}
                        />
                      </div>
                      <span className="progress-pct">{row.progress}%</span>
                    </div>
                  </td>
                  <td className="num-col cell-strong">{row.value}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>{row.targetDate}</td>
                  <td>{row.manager}</td>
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
