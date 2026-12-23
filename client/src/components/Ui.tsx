import type { ReactNode } from 'react'

export type PillTone = 'green' | 'amber' | 'red' | 'blue' | 'grey'
export type IconTone = 'accent' | 'blue' | 'green' | 'purple' | 'amber' | 'red'

export function StatusPill({
  label,
  tone,
}: {
  label: string
  tone: PillTone
}) {
  return <span className={`pill pill-${tone}`}>{label}</span>
}

export function KpiCard({
  label,
  value,
  unit,
  change,
  icon,
  tone = 'accent',
}: {
  label: string
  value: string | number
  unit?: string
  change?: string
  icon: ReactNode
  tone?: IconTone
}) {
  const changeTone = change
    ? /^\s*\+/.test(change)
      ? 'positive'
      : /^\s*-/.test(change)
        ? 'negative'
        : ''
    : ''

  return (
    <div className="kpi-card">
      <div>
        <div className="kpi-label">{label}</div>
        <div className="kpi-value-row">
          <span className="kpi-value">{value}</span>
          {unit ? <span className="kpi-unit">{unit}</span> : null}
        </div>
        {change ? <div className={`kpi-change ${changeTone}`}>{change}</div> : null}
      </div>
      <div className={`kpi-icon-box tone-${tone}`}>{icon}</div>
    </div>
  )
}
