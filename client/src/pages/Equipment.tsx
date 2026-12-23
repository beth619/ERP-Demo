import { useState } from 'react'
import {
  Activity,
  Download,
  Eye,
  Filter,
  Gauge,
  MapPin,
  MoreHorizontal,
  Search,
  Truck,
  Wrench,
} from 'lucide-react'
import { equipmentData } from '../mock/data'
import { KpiCard, StatusPill, type IconTone, type PillTone } from '../components/Ui'

const KPI_ICONS = [Truck, Activity, Wrench, Gauge]

const STATUS_TONE: Record<string, PillTone> = {
  Operating: 'green',
  Maintenance: 'amber',
}

const CONDITION_TONE: Record<string, PillTone> = {
  Good: 'green',
  Fair: 'amber',
  Poor: 'red',
}

export default function Equipment() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const filtered = equipmentData.assets.filter((a) => {
    if (statusFilter !== 'All' && a.status !== statusFilter) return false
    const q = search.trim().toLowerCase()
    if (!q) return true
    return (
      a.code.toLowerCase().includes(q) ||
      a.name.toLowerCase().includes(q) ||
      a.type.toLowerCase().includes(q) ||
      a.project.toLowerCase().includes(q) ||
      a.operator.toLowerCase().includes(q)
    )
  })

  return (
    <>
      <div className="page-header">
        <div className="page-title-group">
          <h1 className="page-title">Equipment</h1>
          <p className="page-subtitle">Heavy machinery allocation, utilization hours, and service schedules</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-secondary">
            <Eye size={15} />
            View Details
          </button>
          <button type="button" className="btn btn-secondary">
            <MapPin size={15} />
            Track Location
          </button>
          <button type="button" className="btn btn-primary">
            <Wrench size={15} />
            Schedule Service
          </button>
        </div>
      </div>

      <div className="grid-4">
        {equipmentData.kpis.map((kpi, idx) => {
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
            <h2 className="card-title">Assets</h2>
          </div>
          <div className="toolbar-right">
            <div className="table-search">
              <Search size={14} className="table-search-icon" />
              <input
                type="text"
                className="table-search-input"
                placeholder="Search equipment..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Filter size={14} color="var(--text-muted)" />
              <select
                aria-label="Filter equipment by status"
                className="field-select"
                style={{ height: 34, width: 'auto' }}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">Filters: All</option>
                <option value="Operating">Operating</option>
                <option value="Maintenance">Maintenance</option>
              </select>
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
                <th>Asset Code</th>
                <th>Equipment Name</th>
                <th>Type</th>
                <th>Assigned Project</th>
                <th>Status</th>
                <th>Operator</th>
                <th className="th-right">Hours Today</th>
                <th>Next Service</th>
                <th>Condition</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.map((asset) => (
                <tr key={asset.code}>
                  <td className="cell-strong">{asset.code}</td>
                  <td className="cell-strong">{asset.name}</td>
                  <td>{asset.type}</td>
                  <td>{asset.project}</td>
                  <td>
                    <StatusPill label={asset.status} tone={STATUS_TONE[asset.status] ?? 'grey'} />
                  </td>
                  <td>{asset.operator}</td>
                  <td className="num-col cell-strong">{asset.hoursToday}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>{asset.nextService}</td>
                  <td>
                    <StatusPill label={asset.condition} tone={CONDITION_TONE[asset.condition] ?? 'grey'} />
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
