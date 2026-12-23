import { useMemo, useState } from 'react'
import { AlertCircle, ArrowLeftRight, Download, Loader2, Plus, Search, X } from 'lucide-react'
import { useApp } from '../context/useApp'
import type { MovementType } from '../mock/data'
import { StatusPill, type PillTone } from '../components/Ui'
import { formatShortDate } from '../utils/format'

const MOVEMENT_TYPE_TONES: Record<MovementType, PillTone> = {
  received: 'green',
  returned: 'blue',
  issued: 'amber',
  damaged: 'red',
}

const MOVEMENT_TYPES: MovementType[] = ['received', 'issued', 'returned', 'damaged']

export default function Movements() {
  const { user, materials, movementList, loading, error: pageError, recordMovement } = useApp()

  const [search, setSearch] = useState('')

  const [showForm, setShowForm] = useState(false)
  const [materialId, setMaterialId] = useState('')
  const [type, setType] = useState<MovementType>('received')
  const [quantity, setQuantity] = useState('')
  const [reference, setReference] = useState('')
  const [note, setNote] = useState('')
  const [formError, setFormError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const activeMaterialId = materialId || materials[0]?.id || ''
  const canRecord = user.role === 'storekeeper' || user.role === 'manager'
  const referenceRequired = type === 'issued' || type === 'damaged'

  const visibleRows = useMemo(() => {
    const query = search.trim().toLowerCase()
    return movementList
      .slice(0, 100)
      .filter((row) => {
        if (!query) return true
        return (
          (row.material ?? '').toLowerCase().includes(query) ||
          (row.type ?? '').toLowerCase().includes(query) ||
          (row.reference ?? '').toLowerCase().includes(query) ||
          (row.note ?? '').toLowerCase().includes(query) ||
          (row.recorded_by ?? '').toLowerCase().includes(query)
        )
      })
  }, [movementList, search])

  const resetForm = () => {
    setMaterialId(materials[0]?.id ?? '')
    setType('received')
    setQuantity('')
    setReference('')
    setNote('')
    setFormError(null)
  }

  const handleOpenForm = () => {
    resetForm()
    setShowForm(true)
  }

  const handleSaveMovement = async () => {
    setFormError(null)
    const qty = Number(quantity)
    if (!activeMaterialId) {
      setFormError('Please select a material')
      return
    }
    if (!Number.isFinite(qty) || qty <= 0) {
      setFormError('Quantity must be above zero')
      return
    }
    if (referenceRequired && !reference.trim()) {
      setFormError('Say what it was issued for')
      return
    }

    setSubmitting(true)
    const result = await recordMovement({
      materialId: activeMaterialId,
      type,
      quantity: qty,
      reference,
      note,
    })
    setSubmitting(false)

    if (!result.ok) {
      setFormError(result.error ?? 'Failed to record movement')
      return
    }

    setShowForm(false)
    resetForm()
  }

  return (
    <>
      <div className="page-header">
        <div className="page-title-group">
          <h1 className="page-title">Movements</h1>
          <p className="page-subtitle">Latest store receipts, issues, returns, and damage logs (max 100 rows)</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-secondary">
            <Download size={15} />
            Export
          </button>
          {canRecord ? (
            <button type="button" className="btn btn-primary" onClick={handleOpenForm}>
              <Plus size={15} />
              Record movement
            </button>
          ) : null}
        </div>
      </div>

      {pageError ? (
        <div className="alert-banner alert-red" role="alert">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <AlertCircle size={16} />
            {pageError}
          </span>
        </div>
      ) : null}

      {showForm && canRecord ? (
        <div className="panel-drawer">
          <div className="card-header" style={{ marginBottom: 4 }}>
            <div>
              <h2 className="card-title">Record Stock Movement</h2>
              <p className="card-subtitle">Updates site store balance immediately</p>
            </div>
            <button
              type="button"
              className="row-menu-btn"
              onClick={() => setShowForm(false)}
              aria-label="Close movement form"
            >
              <X size={16} />
            </button>
          </div>

          {formError ? (
            <div className="alert-banner alert-red" role="alert">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <AlertCircle size={16} />
                {formError}
              </span>
            </div>
          ) : null}

          <div className="grid-3">
            <div className="field-group">
              <label className="field-label" htmlFor="mov-material">
                Material
              </label>
              <select
                id="mov-material"
                className="field-select"
                value={activeMaterialId}
                onChange={(e) => setMaterialId(e.target.value)}
                disabled={materials.length === 0}
              >
                {materials.length === 0 ? (
                  <option value="">Loading materials...</option>
                ) : (
                  materials.map((mat) => (
                    <option key={mat.id} value={mat.id}>
                      {mat.name} ({mat.unit})
                    </option>
                  ))
                )}
              </select>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="mov-type">
                Type
              </label>
              <select
                id="mov-type"
                className="field-select"
                value={type}
                onChange={(e) => setType(e.target.value as MovementType)}
              >
                {MOVEMENT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="mov-qty">
                Quantity
              </label>
              <input
                id="mov-qty"
                type="number"
                min="1"
                step="any"
                className="field-input"
                placeholder="e.g. 25"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>
          </div>

          <div className="grid-2">
            <div className="field-group">
              <label className="field-label" htmlFor="mov-reference">
                Reference {referenceRequired ? '(required)' : '(optional)'}
              </label>
              <input
                id="mov-reference"
                type="text"
                className="field-input"
                placeholder={
                  referenceRequired ? 'Say what it was issued for' : 'e.g. Delivery Note DN-88420'
                }
                value={reference}
                onChange={(e) => setReference(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="mov-note">
                Note
              </label>
              <input
                id="mov-note"
                type="text"
                className="field-input"
                placeholder="Optional remarks"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSaveMovement}
              disabled={submitting}
            >
              {submitting ? 'Saving...' : 'Save movement'}
            </button>
          </div>
        </div>
      ) : null}

      <div className="card card-flush">
        <div className="table-toolbar">
          <div className="toolbar-left">
            <span className="card-subtitle" style={{ margin: 0 }}>
              Showing {visibleRows.length} movements (newest first)
            </span>
          </div>
          <div className="toolbar-right">
            <div className="table-search">
              <Search size={14} className="table-search-icon" />
              <input
                type="text"
                className="table-search-input"
                placeholder="Search movements..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        {loading ? (
          <div className="state-box">
            <Loader2 size={22} color="var(--accent)" />
            <div className="state-title">Loading movements...</div>
          </div>
        ) : visibleRows.length === 0 ? (
          <div className="state-box">
            <ArrowLeftRight size={24} color="var(--text-muted)" />
            <div className="state-title">No movements recorded</div>
            <div>Stock receipts, issues, returns, and damage logs will appear here.</div>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Material</th>
                  <th>Type</th>
                  <th className="th-right">Quantity</th>
                  <th>Unit</th>
                  <th>Reference</th>
                  <th>Note</th>
                  <th>Recorded By</th>
                </tr>
              </thead>
              <tbody>
                {visibleRows.map((row) => (
                  <tr key={row.id}>
                    <td style={{ whiteSpace: 'nowrap' }}>{formatShortDate(row.created_at)}</td>
                    <td className="cell-strong">{row.material}</td>
                    <td>
                      <StatusPill label={row.type} tone={MOVEMENT_TYPE_TONES[row.type]} />
                    </td>
                    <td className="num-col cell-strong">{row.quantity.toLocaleString()}</td>
                    <td>{row.unit}</td>
                    <td>{row.reference}</td>
                    <td>{row.note}</td>
                    <td>{row.recorded_by}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  )
}
