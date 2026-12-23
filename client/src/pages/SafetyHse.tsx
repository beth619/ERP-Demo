import { useState } from 'react'
import {
  AlertTriangle,
  BellRing,
  CalendarCheck,
  ClipboardCheck,
  Download,
  Eye,
  FileWarning,
  HardHat,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { safetyHseData } from '../mock/data'
import { KpiCard, StatusPill, type IconTone, type PillTone } from '../components/Ui'

const KPI_ICONS = [ShieldCheck, CalendarCheck, AlertTriangle, BellRing, HardHat]
type LogTab = 'Incidents' | 'Permits' | 'Training'

const SEVERITY_TONE: Record<string, PillTone> = {
  High: 'red',
  Medium: 'amber',
  Low: 'green',
}

const INCIDENT_STATUS_TONE: Record<string, PillTone> = {
  investigating: 'amber',
  open: 'blue',
  resolved: 'green',
  closed: 'grey',
}

const PERMIT_STATUS_TONE: Record<string, PillTone> = {
  active: 'green',
  expired: 'red',
  closed: 'grey',
}

const TRAINING_STATUS_TONE: Record<string, PillTone> = {
  completed: 'green',
  'in progress': 'blue',
}

export default function SafetyHse() {
  const [tab, setTab] = useState<LogTab>('Incidents')
  const [search, setSearch] = useState('')

  const q = search.trim().toLowerCase()

  const incidentRows = safetyHseData.logs.Incidents.filter((row) => {
    if (!q) return true
    return (
      row.id.toLowerCase().includes(q) ||
      row.type.toLowerCase().includes(q) ||
      row.project.toLowerCase().includes(q) ||
      row.description.toLowerCase().includes(q) ||
      row.status.toLowerCase().includes(q)
    )
  })

  const permitRows = safetyHseData.logs.Permits.filter((row) => {
    if (!q) return true
    return (
      row.id.toLowerCase().includes(q) ||
      row.workType.toLowerCase().includes(q) ||
      row.project.toLowerCase().includes(q) ||
      row.zone.toLowerCase().includes(q)
    )
  })

  const trainingRows = safetyHseData.logs.Training.filter((row) => {
    if (!q) return true
    return (
      row.id.toLowerCase().includes(q) ||
      row.topic.toLowerCase().includes(q) ||
      row.project.toLowerCase().includes(q) ||
      row.trainer.toLowerCase().includes(q)
    )
  })

  return (
    <>
      <div className="page-header">
        <div className="page-title-group">
          <span className="breadcrumb">HSE Management</span>
          <h1 className="page-title">Safety &amp; HSE Dashboard</h1>
          <p className="page-subtitle">
            Health, safety &amp; environment compliance across all projects
          </p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-primary">
            <AlertTriangle size={15} />
            Report Incident
          </button>
        </div>
      </div>

      <div className="grid-5">
        {safetyHseData.kpis.map((kpi, idx) => {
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

      <div className="grid-2">
        {/* Left: PPE Compliance by Site */}
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">PPE Compliance by Site</h2>
              <p className="card-subtitle">Active site helmet, harness, and vest audit scores</p>
            </div>
          </div>
          <div className="hbar-list">
            {safetyHseData.ppeBySite.map((item) => (
              <div key={item.site} className="hbar-item">
                <div className="hbar-top">
                  <span className="cell-strong">{item.site}</span>
                  <span className="num-col cell-strong">{item.compliance}%</span>
                </div>
                <div className="hbar-track">
                  <div
                    className="hbar-fill"
                    style={{
                      width: `${item.compliance}%`,
                      background: item.compliance >= 90 ? 'var(--chart-green)' : 'var(--chart-amber)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Recent Toolbox Talks + Quick Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Recent Toolbox Talks</h2>
            </div>
            <div className="activity-list">
              {safetyHseData.toolboxTalks.map((talk) => (
                <div key={talk.topic} className="activity-item">
                  <div className="activity-icon">
                    <Users size={15} />
                  </div>
                  <div className="activity-body">
                    <div className="activity-title">{talk.topic}</div>
                    <div className="activity-desc">{talk.attendees} attendees</div>
                  </div>
                  <span className="activity-time">{talk.date}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Quick Actions</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button
                type="button"
                className="btn btn-secondary"
                style={{ justifyContent: 'flex-start', height: 40 }}
              >
                <Eye size={16} />
                Report Safety Observation
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                style={{ justifyContent: 'flex-start', height: 40 }}
              >
                <FileWarning size={16} />
                Request Work Permit
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                style={{ justifyContent: 'flex-start', height: 40 }}
              >
                <ClipboardCheck size={16} />
                Schedule Safety Audit
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabbed Log */}
      <div className="card card-flush">
        <div className="table-toolbar">
          <div className="toolbar-left">
            <div className="tabs-bar" role="tablist" aria-label="HSE log tabs">
              {(['Incidents', 'Permits', 'Training'] as LogTab[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={tab === t}
                  className={`tab-btn ${tab === t ? 'active' : ''}`}
                  onClick={() => setTab(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="toolbar-right">
            <div className="table-search">
              <Search size={14} className="table-search-icon" />
              <input
                type="text"
                className="table-search-input"
                placeholder={`Search ${tab.toLowerCase()}...`}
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
          {tab === 'Incidents' ? (
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Project</th>
                  <th>Description</th>
                  <th>Severity</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {incidentRows.map((row) => (
                  <tr key={row.id}>
                    <td className="cell-strong">{row.id}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{row.date}</td>
                    <td>
                      {row.type === 'Observation' ? (
                        <StatusPill label={row.type} tone="blue" />
                      ) : (
                        row.type
                      )}
                    </td>
                    <td className="cell-strong">{row.project}</td>
                    <td>{row.description}</td>
                    <td>
                      <StatusPill label={row.severity} tone={SEVERITY_TONE[row.severity] ?? 'grey'} />
                    </td>
                    <td>
                      <StatusPill
                        label={row.status}
                        tone={INCIDENT_STATUS_TONE[row.status] ?? 'grey'}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : tab === 'Permits' ? (
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Date</th>
                  <th>Work Type</th>
                  <th>Project</th>
                  <th>Zone</th>
                  <th>Valid Until</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {permitRows.map((row) => (
                  <tr key={row.id}>
                    <td className="cell-strong">{row.id}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{row.date}</td>
                    <td>{row.workType}</td>
                    <td className="cell-strong">{row.project}</td>
                    <td>{row.zone}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{row.validUntil}</td>
                    <td>
                      <StatusPill
                        label={row.status}
                        tone={PERMIT_STATUS_TONE[row.status] ?? 'grey'}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Date</th>
                  <th>Topic</th>
                  <th>Project</th>
                  <th>Trainer</th>
                  <th className="th-right">Attendees</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {trainingRows.map((row) => (
                  <tr key={row.id}>
                    <td className="cell-strong">{row.id}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{row.date}</td>
                    <td className="cell-strong">{row.topic}</td>
                    <td>{row.project}</td>
                    <td>{row.trainer}</td>
                    <td className="num-col cell-strong">{row.attendees}</td>
                    <td>
                      <StatusPill
                        label={row.status}
                        tone={TRAINING_STATUS_TONE[row.status] ?? 'grey'}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  )
}
