import { useState } from 'react'
import {
  Briefcase,
  CheckCircle2,
  Download,
  MoreHorizontal,
  Search,
  Star,
  Users,
  Wallet,
} from 'lucide-react'
import { subcontractorsData } from '../mock/data'
import { KpiCard, StatusPill, type IconTone, type PillTone } from '../components/Ui'

const KPI_ICONS = [Users, CheckCircle2, Wallet, Star]
const KPI_TONES: IconTone[] = ['blue', 'green', 'accent', 'purple']

const BILLING_TONE: Record<string, PillTone> = {
  Approved: 'green',
  'Under Review': 'amber',
  Draft: 'grey',
}

const STATUS_TONE: Record<string, PillTone> = {
  Active: 'green',
  Completed: 'grey',
}

export default function Subcontractors() {
  const [search, setSearch] = useState('')

  const filtered = subcontractorsData.rows.filter((row) => {
    const q = search.trim().toLowerCase()
    if (!q) return true
    return (
      row.contractor.toLowerCase().includes(q) ||
      row.trade.toLowerCase().includes(q) ||
      row.project.toLowerCase().includes(q) ||
      row.billingStatus.toLowerCase().includes(q) ||
      row.status.toLowerCase().includes(q)
    )
  })

  return (
    <>
      <div className="page-header">
        <div className="page-title-group">
          <h1 className="page-title">Subcontractors</h1>
          <p className="page-subtitle">
            Trade partner contracts, billing status, and site performance ratings
          </p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-secondary">
            <Download size={15} />
            Export
          </button>
        </div>
      </div>

      <div className="grid-4">
        {subcontractorsData.kpis.map((kpi, idx) => {
          const Icon = KPI_ICONS[idx % KPI_ICONS.length]
          return (
            <KpiCard
              key={kpi.label}
              label={kpi.label}
              value={kpi.value}
              change={kpi.change}
              icon={<Icon size={19} />}
              tone={KPI_TONES[idx % KPI_TONES.length]}
            />
          )
        })}
      </div>

      <div className="card card-flush">
        <div className="table-toolbar">
          <div className="toolbar-left">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Briefcase size={16} color="var(--accent)" />
              <h2 className="card-title">Contracted Trade Partners</h2>
            </div>
          </div>
          <div className="toolbar-right">
            <div className="table-search">
              <Search size={14} className="table-search-icon" />
              <input
                type="text"
                className="table-search-input"
                placeholder="Search contractors or trades..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Contractor</th>
                <th>Trade</th>
                <th>Assigned Project</th>
                <th className="th-right">Contract Value</th>
                <th>Billing Status</th>
                <th className="th-right">Rating</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row.contractor}>
                  <td className="cell-strong">{row.contractor}</td>
                  <td>{row.trade}</td>
                  <td>{row.project}</td>
                  <td className="num-col cell-strong">{row.contractValue}</td>
                  <td>
                    <StatusPill
                      label={row.billingStatus}
                      tone={BILLING_TONE[row.billingStatus] ?? 'grey'}
                    />
                  </td>
                  <td className="num-col">
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        fontWeight: 600,
                      }}
                    >
                      <Star size={13} fill="var(--warning)" color="var(--warning)" />
                      {row.rating}
                    </span>
                  </td>
                  <td>
                    <StatusPill label={row.status} tone={STATUS_TONE[row.status] ?? 'grey'} />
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
