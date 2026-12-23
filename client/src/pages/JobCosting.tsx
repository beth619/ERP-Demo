import { useState } from 'react'
import { Calculator, Download, PieChart, TrendingDown, TrendingUp } from 'lucide-react'
import { jobCostingData } from '../mock/data'
import { KpiCard, type IconTone } from '../components/Ui'

const TIMEFRAMES = ['Today', '7 Days', '30 Days', '90 Days', 'Custom']
const KPI_ICONS = [Calculator, PieChart, TrendingDown, TrendingUp]

export default function JobCosting() {
  const [timeframe, setTimeframe] = useState('30 Days')

  const maxBva = Math.max(
    ...jobCostingData.budgetVsActual.map((d) => Math.max(d.budget, d.actual)),
  )
  const maxTrend = Math.max(...jobCostingData.monthlyExpenditure.map((d) => d.amount))

  // Donut gradient summing to 100%
  const donutGradient = (() => {
    const { stops } = jobCostingData.categoryDonut.reduce<{
      acc: number
      stops: string[]
    }>(
      (state, seg) => {
        const start = state.acc
        const end = start + seg.pct
        return {
          acc: end,
          stops: [...state.stops, `${seg.color} ${start}% ${end}%`],
        }
      },
      { acc: 0, stops: [] },
    )
    return `conic-gradient(${stops.join(', ')})`
  })()

  // Line chart for Monthly Expenditure Trend (in Lakhs)
  const w = 440
  const h = 165
  const padX = 28
  const padY = 18
  const trendPts = jobCostingData.monthlyExpenditure
  const toX = (i: number) => padX + (i / (trendPts.length - 1)) * (w - padX * 2)
  const toY = (val: number) => h - padY - ((val - 30) / (maxTrend - 26)) * (h - padY * 2)
  const trendPath = trendPts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i)} ${toY(p.amount)}`)
    .join(' ')

  return (
    <>
      <div className="page-header">
        <div className="page-title-group">
          <h1 className="page-title">Job Costing &amp; Analytics</h1>
          <p className="page-subtitle">Cost variance, category breakdown, and project burn rate</p>
        </div>

        <div className="page-actions">
          <div className="timeframe-pills" role="group" aria-label="Timeframe">
            {TIMEFRAMES.map((tf) => (
              <button
                key={tf}
                type="button"
                className={`timeframe-pill ${timeframe === tf ? 'active' : ''}`}
                onClick={() => setTimeframe(tf)}
              >
                {tf}
              </button>
            ))}
          </div>
          <button type="button" className="btn btn-secondary">
            <Download size={15} />
            Export
          </button>
        </div>
      </div>

      <div className="grid-4">
        {jobCostingData.kpis.map((kpi, idx) => {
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

      {/* Quarterly Cards */}
      <div className="grid-4">
        {jobCostingData.quarterlyCards.map((q) => {
          const isNeg = q.note.trim().startsWith('-')
          const isPos = q.note.trim().startsWith('+')
          return (
            <div key={q.quarter} className="card" style={{ padding: '14px 16px' }}>
              <div className="kpi-label">{q.quarter}</div>
              <div className="kpi-value" style={{ fontSize: 22 }}>
                {q.value}
              </div>
              <div className={`kpi-change ${isPos ? 'positive' : isNeg ? 'negative' : ''}`}>
                {q.note}
              </div>
            </div>
          )
        })}
      </div>

      {/* Donut + Material Cost Distribution */}
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Cost Breakdown by Category</h2>
              <p className="card-subtitle">Distribution across {timeframe.toLowerCase()} ledger</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 28, flexWrap: 'wrap' }}>
            <div
              style={{
                width: 156,
                height: 156,
                borderRadius: '999px',
                background: donutGradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: '999px',
                  background: 'var(--white)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)' }}>2.78 Cr</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Total spent</span>
              </div>
            </div>

            <div style={{ flex: 1, minWidth: 180, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {jobCostingData.categoryDonut.map((seg) => (
                <div
                  key={seg.label}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 13 }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: 3,
                        backgroundColor: seg.color,
                        display: 'inline-block',
                      }}
                    />
                    <span className="cell-strong">{seg.label}</span>
                  </span>
                  <span className="num-col" style={{ color: 'var(--text-muted)' }}>
                    {seg.value} L ({seg.pct}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Material Cost Distribution */}
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Material Cost Distribution</h2>
              <p className="card-subtitle">Share of materials expenditure (100% split)</p>
            </div>
          </div>

          <div className="hbar-list">
            {jobCostingData.materialCostDistribution.map((item) => (
              <div key={item.label} className="hbar-item">
                <div className="hbar-top">
                  <span className="cell-strong">{item.label}</span>
                  <span className="num-col cell-strong">
                    {item.amount} ({item.pct}%)
                  </span>
                </div>
                <div className="hbar-track">
                  <div
                    className="hbar-fill"
                    style={{ width: `${item.pct}%`, background: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Budget vs Actual & Cost by Project */}
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Budget vs Actual</h2>
              <p className="card-subtitle">Comparison by work package (L)</p>
            </div>
            <div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'var(--text-muted)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 9, height: 9, borderRadius: 2, background: 'var(--chart-blue)', display: 'inline-block' }} />
                Budget
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 9, height: 9, borderRadius: 2, background: 'var(--chart-amber)', display: 'inline-block' }} />
                Actual
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {jobCostingData.budgetVsActual.map((item) => (
              <div key={item.category} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
                  <span className="cell-strong">{item.category}</span>
                  <span className="num-col" style={{ color: 'var(--text-muted)' }}>
                    {item.actual} L / {item.budget} L
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <div className="hbar-track" style={{ height: 6 }}>
                    <div
                      className="hbar-fill"
                      style={{ width: `${(item.budget / maxBva) * 100}%`, background: 'var(--chart-blue)' }}
                    />
                  </div>
                  <div className="hbar-track" style={{ height: 6 }}>
                    <div
                      className="hbar-fill"
                      style={{ width: `${(item.actual / maxBva) * 100}%`, background: 'var(--chart-amber)' }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Cost by Project</h2>
              <p className="card-subtitle">Cumulative spend across active sites (L)</p>
            </div>
          </div>
          <div className="hbar-list">
            {jobCostingData.costByProject.map((item) => (
              <div key={item.project} className="hbar-item">
                <div className="hbar-top">
                  <span className="cell-strong">{item.project}</span>
                  <span className="num-col cell-strong">{item.cost}</span>
                </div>
                <div className="hbar-track">
                  <div
                    className="hbar-fill"
                    style={{ width: `${item.pct}%`, background: 'var(--chart-purple)' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Labor Cost & Monthly Expenditure Trend */}
      <div className="grid-2">
        <div className="card card-flush">
          <div className="table-toolbar">
            <div className="toolbar-left">
              <div>
                <h2 className="card-title">Labor Cost</h2>
                <p className="card-subtitle">Trade headcount, budgeted vs actual spend</p>
              </div>
            </div>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Trade</th>
                  <th className="th-right">Headcount</th>
                  <th className="th-right">Budgeted</th>
                  <th className="th-right">Actual</th>
                  <th className="th-right">Variance</th>
                </tr>
              </thead>
              <tbody>
                {jobCostingData.laborCost.map((row) => (
                  <tr key={row.trade}>
                    <td className="cell-strong">{row.trade}</td>
                    <td className="num-col">{row.headcount}</td>
                    <td className="num-col">{row.budgeted}</td>
                    <td className="num-col cell-strong">{row.actual}</td>
                    <td
                      className="num-col cell-strong"
                      style={{ color: row.isOver ? 'var(--danger)' : 'var(--success)' }}
                    >
                      {row.variance}
                    </td>
                  </tr>
                ))}
                <tr style={{ background: 'var(--bg-subtle)', fontWeight: 700 }}>
                  <td className="cell-strong">Total</td>
                  <td className="num-col cell-strong">{jobCostingData.laborCostTotal.headcount}</td>
                  <td className="num-col cell-strong">{jobCostingData.laborCostTotal.budgeted}</td>
                  <td className="num-col cell-strong">{jobCostingData.laborCostTotal.actual}</td>
                  <td
                    className="num-col cell-strong"
                    style={{
                      color: jobCostingData.laborCostTotal.isOver
                        ? 'var(--danger)'
                        : 'var(--success)',
                    }}
                  >
                    {jobCostingData.laborCostTotal.variance}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Monthly Expenditure Trend</h2>
              <p className="card-subtitle">Jul – Dec site spend progression (L)</p>
            </div>
          </div>

          <svg viewBox={`0 0 ${w} ${h + 18}`} style={{ width: '100%', height: 220, display: 'block' }}>
            {[35, 45, 55].map((tick) => {
              const y = toY(tick)
              return (
                <g key={tick}>
                  <line x1={padX} y1={y} x2={w - padX} y2={y} stroke="var(--border-subtle)" strokeWidth="1" />
                  <text x={2} y={y + 4} fontSize="10" fill="var(--text-muted)">
                    {tick}L
                  </text>
                </g>
              )
            })}
            <path d={trendPath} fill="none" stroke="var(--chart-green)" strokeWidth="2.5" />
            {trendPts.map((p, i) => (
              <g key={p.month}>
                <circle cx={toX(i)} cy={toY(p.amount)} r="4" fill="var(--chart-green)" />
                <text x={toX(i)} y={h + 12} textAnchor="middle" fontSize="11" fill="var(--text-muted)">
                  {p.month}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </>
  )
}
