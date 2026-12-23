import { useState } from 'react'
import {
  Activity,
  Award,
  CheckCircle2,
  Download,
  FileText,
  FolderKanban,
  MoreHorizontal,
  PackageCheck,
  Search,
  ShieldCheck,
  Star,
  TrendingUp,
  Users,
  Wrench,
} from 'lucide-react'
import { dashboardData } from '../mock/data'
import { KpiCard, StatusPill, type IconTone, type PillTone } from '../components/Ui'

const KPI_ICONS = [FolderKanban, FileText, TrendingUp, Activity, ShieldCheck, Award]

const STATUS_TONE: Record<string, PillTone> = {
  'On Track': 'green',
  Delayed: 'amber',
  'At Risk': 'red',
}

const ACTIVITY_TONE: Record<string, { tone: IconTone; Icon: typeof PackageCheck }> = {
  green: { tone: 'green', Icon: PackageCheck },
  amber: { tone: 'amber', Icon: FileText },
  blue: { tone: 'blue', Icon: CheckCircle2 },
  purple: { tone: 'purple', Icon: Wrench },
}

export default function Dashboard() {
  const [search, setSearch] = useState('')

  const filteredProjects = dashboardData.activeProjects.filter((p) => {
    const q = search.trim().toLowerCase()
    if (!q) return true
    return (
      p.code.toLowerCase().includes(q) ||
      p.project.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.pm.toLowerCase().includes(q)
    )
  })

  const maxCash = Math.max(
    ...dashboardData.monthlyCashFlow.map((d) => Math.max(d.inflow, d.outflow)),
  )

  // SVG line chart points for Portfolio Progress
  const w = 440
  const h = 160
  const padX = 28
  const padY = 18
  const pts = dashboardData.portfolioProgress
  const toX = (i: number) => padX + (i / (pts.length - 1)) * (w - padX * 2)
  const toY = (val: number) => h - padY - ((val - 10) / 60) * (h - padY * 2)
  const plannedPath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i)} ${toY(p.planned)}`).join(' ')
  const actualPath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i)} ${toY(p.actual)}`).join(' ')

  return (
    <>
      <div className="page-header">
        <div className="page-title-group">
          <div className="page-title-row">
            <h1 className="page-title">Executive Dashboard</h1>
            <span className="live-badge">
              <span className="live-dot" />
              Live
            </span>
            <span className="last-updated">Last updated: {dashboardData.lastUpdated}</span>
          </div>
          <p className="page-subtitle">
            Portfolio health, site store billing, cash flow, and active construction progress
          </p>
        </div>

        <div className="page-actions">
          <button type="button" className="btn btn-secondary">
            <Download size={15} />
            Export
          </button>
        </div>
      </div>

      {/* Six KPI cards in two rows of three */}
      <div className="grid-3">
        {dashboardData.kpis.map((kpi, idx) => {
          const Icon = KPI_ICONS[idx % KPI_ICONS.length]
          return (
            <KpiCard
              key={kpi.label}
              label={kpi.label}
              value={kpi.value}
              unit={kpi.unit}
              change={kpi.change}
              icon={<Icon size={19} />}
              tone={kpi.tone as IconTone}
            />
          )
        })}
      </div>

      {/* Cost Breakdown & Portfolio Progress */}
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Cost Breakdown (%)</h2>
              <p className="card-subtitle">Share of total project expenditure by cost head</p>
            </div>
          </div>
          <div className="hbar-list">
            {dashboardData.costBreakdown.map((item) => (
              <div key={item.label} className="hbar-item">
                <div className="hbar-top">
                  <span className="cell-strong">{item.label}</span>
                  <span className="num-col cell-strong">{item.pct}%</span>
                </div>
                <div className="hbar-track">
                  <div
                    className="hbar-fill"
                    style={{ width: `${item.pct}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Portfolio Progress (%)</h2>
              <p className="card-subtitle">Planned vs actual completion trajectory</p>
            </div>
            <div style={{ display: 'flex', gap: 14, fontSize: 12, color: 'var(--text-muted)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 10, height: 3, background: 'var(--chart-blue)', display: 'inline-block' }} />
                Planned
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 10, height: 3, background: 'var(--accent)', display: 'inline-block' }} />
                Actual
              </span>
            </div>
          </div>

          <svg viewBox={`0 0 ${w} ${h + 18}`} style={{ width: '100%', height: 195, display: 'block' }}>
            {[20, 35, 50, 65].map((tick) => {
              const y = toY(tick)
              return (
                <g key={tick}>
                  <line x1={padX} y1={y} x2={w - padX} y2={y} stroke="var(--border-subtle)" strokeWidth="1" />
                  <text x={4} y={y + 4} fontSize="10" fill="var(--text-muted)">
                    {tick}%
                  </text>
                </g>
              )
            })}
            <path d={plannedPath} fill="none" stroke="var(--chart-blue)" strokeWidth="2.2" strokeDasharray="4 3" />
            <path d={actualPath} fill="none" stroke="var(--accent)" strokeWidth="2.5" />
            {pts.map((p, i) => (
              <g key={p.month}>
                <circle cx={toX(i)} cy={toY(p.planned)} r="3.5" fill="var(--chart-blue)" />
                <circle cx={toX(i)} cy={toY(p.actual)} r="4" fill="var(--accent)" />
                <text x={toX(i)} y={h + 12} textAnchor="middle" fontSize="11" fill="var(--text-muted)">
                  {p.month}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Active Projects Table */}
      <div className="card card-flush">
        <div className="table-toolbar">
          <div className="toolbar-left">
            <h2 className="card-title">Active Projects</h2>
          </div>
          <div className="toolbar-right">
            <div className="table-search">
              <Search size={14} className="table-search-icon" />
              <input
                type="text"
                className="table-search-input"
                placeholder="Search active projects..."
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
                <th>Code</th>
                <th>Project</th>
                <th>Status</th>
                <th className="th-right">Contract (units)</th>
                <th className="th-right">Billed (units)</th>
                <th>Progress</th>
                <th>Location</th>
                <th>PM</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filteredProjects.map((proj) => (
                <tr key={proj.code}>
                  <td className="cell-strong">{proj.code}</td>
                  <td className="cell-strong">{proj.project}</td>
                  <td>
                    <StatusPill label={proj.status} tone={STATUS_TONE[proj.status] ?? 'grey'} />
                  </td>
                  <td className="num-col">{proj.contract}</td>
                  <td className="num-col">{proj.billed}</td>
                  <td>
                    <div className="progress-cell">
                      <div className="progress-track">
                        <div
                          className={`progress-fill ${proj.status === 'On Track' ? 'green' : proj.status === 'Delayed' ? 'amber' : ''}`}
                          style={{ width: `${proj.progress}%` }}
                        />
                      </div>
                      <span className="progress-pct">{proj.progress}%</span>
                    </div>
                  </td>
                  <td>{proj.location}</td>
                  <td>{proj.pm}</td>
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

      {/* Monthly Cash Flow & Top Subcontractors */}
      <div className="grid-asymmetric">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Monthly Cash Flow</h2>
              <p className="card-subtitle">Inflow vs outflow from Jul to Dec (thousand units)</p>
            </div>
            <div style={{ display: 'flex', gap: 14, fontSize: 12, color: 'var(--text-muted)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 9, height: 9, borderRadius: 2, background: 'var(--chart-green)', display: 'inline-block' }} />
                Inflow
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 9, height: 9, borderRadius: 2, background: 'var(--chart-blue)', display: 'inline-block' }} />
                Outflow
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(6, 1fr)',
              gap: 14,
              alignItems: 'end',
              height: 195,
              paddingTop: 18,
            }}
          >
            {dashboardData.monthlyCashFlow.map((row) => (
              <div
                key={row.month}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  height: '100%',
                  justifyContent: 'flex-end',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5, height: 145 }}>
                  <div
                    title={`Inflow: ${row.inflow}k`}
                    style={{
                      width: 16,
                      height: `${Math.round((row.inflow / maxCash) * 135)}px`,
                      background: 'var(--chart-green)',
                      borderRadius: '4px 4px 0 0',
                    }}
                  />
                  <div
                    title={`Outflow: ${row.outflow}k`}
                    style={{
                      width: 16,
                      height: `${Math.round((row.outflow / maxCash) * 135)}px`,
                      background: 'var(--chart-blue)',
                      borderRadius: '4px 4px 0 0',
                    }}
                  />
                </div>
                <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{row.month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Users size={17} color="var(--accent)" />
              <h2 className="card-title">Top Subcontractors</h2>
            </div>
            <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-muted)' }}>
              4 active
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {dashboardData.topSubcontractors.map((sub) => (
              <div
                key={sub.name}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '10px 12px',
                  borderRadius: '10px',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span className="cell-strong">{sub.name}</span>
                    <StatusPill label={sub.status} tone="green" />
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                    {sub.trade}
                  </div>
                </div>

                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div className="cell-strong" style={{ fontVariantNumeric: 'tabular-nums' }}>
                    {sub.value}
                  </div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: 12,
                      color: 'var(--text-muted)',
                      marginTop: 2,
                    }}
                  >
                    <Star size={12} fill="var(--warning)" color="var(--warning)" />
                    <span>{sub.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Recent Activity</h2>
            <p className="card-subtitle">Latest operational updates</p>
          </div>
        </div>

        <div className="activity-list">
          {dashboardData.recentActivity.map((act) => {
            const cfg = ACTIVITY_TONE[act.tone] ?? { tone: 'blue', Icon: Activity }
            const Icon = cfg.Icon
            return (
              <div key={act.id} className="activity-item">
                <div className={`activity-icon tone-${cfg.tone}`}>
                  <Icon size={16} />
                </div>
                <div className="activity-body">
                  <div className="activity-title">{act.title}</div>
                  <div className="activity-desc">{act.desc}</div>
                </div>
                <span className="activity-time">{act.time}</span>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
