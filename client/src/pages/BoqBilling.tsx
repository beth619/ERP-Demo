import { useState } from 'react'
import {
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileCheck2,
  Filter,
  MoreHorizontal,
  Percent,
  Search,
  Send,
} from 'lucide-react'
import { boqBillingData } from '../mock/data'
import { KpiCard, StatusPill, type IconTone, type PillTone } from '../components/Ui'

const KPI_ICONS = [Clock, FileCheck2, CheckCircle2, Percent]

const BILL_STATUS_TONE: Record<string, PillTone> = {
  Approved: 'green',
  Paid: 'green',
  'Under Review': 'amber',
  Draft: 'grey',
}

export default function BoqBilling() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const filtered = boqBillingData.bills.filter((b) => {
    if (statusFilter !== 'All' && b.status !== statusFilter) return false
    const q = search.trim().toLowerCase()
    if (!q) return true
    return (
      b.billNo.toLowerCase().includes(q) ||
      b.project.toLowerCase().includes(q) ||
      b.description.toLowerCase().includes(q) ||
      b.raNo.toLowerCase().includes(q)
    )
  })

  return (
    <>
      <div className="page-header">
        <div className="page-title-group">
          <h1 className="page-title">BOQ &amp; Billing</h1>
          <p className="page-subtitle">Running account valuations, certified quantities, and bill approvals</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-secondary">
            <Eye size={15} />
            View Details
          </button>
          <button type="button" className="btn btn-secondary">
            <Send size={15} />
            Submit for Approval
          </button>
          <button type="button" className="btn btn-primary">
            <CheckCircle2 size={15} />
            Approve Bill
          </button>
        </div>
      </div>

      <div className="grid-4">
        {boqBillingData.kpis.map((kpi, idx) => {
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
            <h2 className="card-title">Bills</h2>
          </div>
          <div className="toolbar-right">
            <div className="table-search">
              <Search size={14} className="table-search-icon" />
              <input
                type="text"
                className="table-search-input"
                placeholder="Search bills..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Filter size={14} color="var(--text-muted)" />
              <select
                aria-label="Filter bills by status"
                className="field-select"
                style={{ height: 34, width: 'auto' }}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">Filters: All</option>
                <option value="Approved">Approved</option>
                <option value="Paid">Paid</option>
                <option value="Under Review">Under Review</option>
                <option value="Draft">Draft</option>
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
                <th>Bill No.</th>
                <th>Project</th>
                <th>Description</th>
                <th>RA No.</th>
                <th className="th-right">Billed Amount</th>
                <th>Status</th>
                <th className="th-right">Approved</th>
                <th className="th-right">Variance</th>
                <th>Submitted</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.map((bill) => (
                <tr key={bill.billNo}>
                  <td className="cell-strong">{bill.billNo}</td>
                  <td className="cell-strong">{bill.project}</td>
                  <td>{bill.description}</td>
                  <td>{bill.raNo}</td>
                  <td className="num-col cell-strong">{bill.billed}</td>
                  <td>
                    <StatusPill label={bill.status} tone={BILL_STATUS_TONE[bill.status] ?? 'grey'} />
                  </td>
                  <td className="num-col">{bill.approved}</td>
                  <td className="num-col">{bill.variance}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>{bill.submitted}</td>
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
