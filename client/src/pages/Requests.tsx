import { useMemo, useState } from 'react'
import {
  AlertCircle,
  Check,
  ClipboardList,
  Download,
  Loader2,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react'
import { useApp } from '../context/useApp'
import type { RequestStatus } from '../mock/data'
import { StatusPill, type PillTone } from '../components/Ui'
import { formatShortDate } from '../utils/format'

const STATUS_TONES: Record<RequestStatus, PillTone> = {
  pending: 'amber',
  approved: 'green',
  rejected: 'red',
}

interface DraftItem {
  key: string
  materialId: string
  quantity: string
}

export default function Requests() {
  const { user, materials, requestList, loading, error: contextError, createRequest, decideRequest } = useApp()

  const [search, setSearch] = useState('')
  const [actionError, setActionError] = useState<string | null>(null)

  const [showForm, setShowForm] = useState(false)
  const [purpose, setPurpose] = useState('')
  const [items, setItems] = useState<DraftItem[]>([
    { key: 'item-1', materialId: '', quantity: '1' },
  ])
  const [formError, setFormError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [decidingId, setDecidingId] = useState<string | null>(null)

  const pageError = actionError ?? contextError
  const isEngineer = user.role === 'engineer'
  const isManager = user.role === 'manager'

  const visibleRequests = useMemo(() => {
    const query = search.trim().toLowerCase()
    return requestList
      .filter((req) => {
        if (!query) return true
        return (
          (req.requested_by ?? '').toLowerCase().includes(query) ||
          (req.note ?? '').toLowerCase().includes(query) ||
          (req.status ?? '').toLowerCase().includes(query)
        )
      })
      .sort((a, b) => b.created_at.localeCompare(a.created_at))
  }, [requestList, search])

  const openNewForm = () => {
    setPurpose('')
    setItems([{ key: `item-${Date.now()}`, materialId: materials[0]?.id ?? '', quantity: '1' }])
    setFormError(null)
    setShowForm(true)
  }

  const handleAddItem = () => {
    setItems((prev) => [
      ...prev,
      { key: `item-${Date.now()}-${prev.length}`, materialId: materials[0]?.id ?? '', quantity: '1' },
    ])
  }

  const handleRemoveItem = (key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key))
  }

  const handleItemChange = (key: string, field: 'materialId' | 'quantity', value: string) => {
    setItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, [field]: value } : item)),
    )
  }

  const handleSubmitRequest = async () => {
    setFormError(null)
    if (!purpose.trim()) {
      setFormError('Purpose is required')
      return
    }
    if (items.length === 0) {
      setFormError('At least one item is required')
      return
    }

    const parsedItems = items.map((item) => ({
      materialId: item.materialId || materials[0]?.id || '',
      quantity: Number(item.quantity),
    }))

    for (const item of parsedItems) {
      if (!item.materialId) {
        setFormError('Please select a material for every item')
        return
      }
      if (!Number.isFinite(item.quantity) || item.quantity <= 0) {
        setFormError('Each item quantity must be above zero')
        return
      }
    }

    setSubmitting(true)
    const result = await createRequest({
      note: purpose,
      items: parsedItems,
    })
    setSubmitting(false)

    if (!result.ok) {
      setFormError(result.error ?? 'Unable to create request')
      return
    }

    setShowForm(false)
    setPurpose('')
  }

  const handleDecide = async (requestId: string, decision: 'approved' | 'rejected') => {
    setActionError(null)
    setDecidingId(requestId)
    const result = await decideRequest(requestId, decision)
    setDecidingId(null)
    if (!result.ok) {
      setActionError(result.error ?? 'Failed to update request')
    }
  }

  return (
    <>
      <div className="page-header">
        <div className="page-title-group">
          <h1 className="page-title">Requests</h1>
          <p className="page-subtitle">
            {isEngineer
              ? 'Your submitted site material requisitions'
              : 'All site engineer material requisitions and approvals'}
          </p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-secondary">
            <Download size={15} />
            Export
          </button>
          {isEngineer ? (
            <button type="button" className="btn btn-primary" onClick={openNewForm}>
              <Plus size={15} />
              New request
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

      {showForm && isEngineer ? (
        <div className="panel-drawer">
          <div className="card-header" style={{ marginBottom: 4 }}>
            <div>
              <h2 className="card-title">New Material Request</h2>
              <p className="card-subtitle">Specify work purpose and required materials</p>
            </div>
            <button
              type="button"
              className="row-menu-btn"
              onClick={() => setShowForm(false)}
              aria-label="Close request form"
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

          <div className="field-group">
            <label className="field-label" htmlFor="req-purpose">
              Purpose (required)
            </label>
            <input
              id="req-purpose"
              type="text"
              className="field-input"
              placeholder="e.g. Level 5 shear wall concrete pour"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span className="field-label">Requested Items</span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleAddItem}>
                <Plus size={14} />
                add another item
              </button>
            </div>

            {items.map((item, idx) => (
              <div
                key={item.key}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 140px auto',
                  gap: 10,
                  alignItems: 'center',
                }}
              >
                <select
                  aria-label={`Item ${idx + 1} material`}
                  className="field-select"
                  value={item.materialId || materials[0]?.id || ''}
                  onChange={(e) => handleItemChange(item.key, 'materialId', e.target.value)}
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

                <input
                  aria-label={`Item ${idx + 1} quantity`}
                  type="number"
                  min="1"
                  step="any"
                  className="field-input"
                  placeholder="Qty"
                  value={item.quantity}
                  onChange={(e) => handleItemChange(item.key, 'quantity', e.target.value)}
                />

                <button
                  type="button"
                  className="row-menu-btn"
                  disabled={items.length <= 1}
                  onClick={() => handleRemoveItem(item.key)}
                  title="Remove item"
                  aria-label="Remove item"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSubmitRequest}
              disabled={submitting}
            >
              Submit request
            </button>
          </div>
        </div>
      ) : null}

      <div className="card card-flush">
        <div className="table-toolbar">
          <div className="toolbar-left">
            <span className="card-subtitle" style={{ margin: 0 }}>
              {visibleRequests.length} {visibleRequests.length === 1 ? 'request' : 'requests'}
            </span>
          </div>
          <div className="toolbar-right">
            <div className="table-search">
              <Search size={14} className="table-search-icon" />
              <input
                type="text"
                className="table-search-input"
                placeholder="Search requests..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        {loading ? (
          <div className="state-box">
            <Loader2 size={22} color="var(--accent)" />
            <div className="state-title">Loading requests...</div>
          </div>
        ) : visibleRequests.length === 0 ? (
          <div className="state-box">
            <ClipboardList size={24} color="var(--text-muted)" />
            <div className="state-title">No material requests</div>
            <div>
              {isEngineer
                ? 'Click "New request" to submit materials needed for your site work.'
                : 'No requisitions match the current search.'}
            </div>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Requested By</th>
                  <th>Purpose</th>
                  <th>Status</th>
                  <th>Decided Date</th>
                </tr>
              </thead>
              <tbody>
                {visibleRequests.map((req) => (
                  <tr key={req.id}>
                    <td style={{ whiteSpace: 'nowrap' }}>{formatShortDate(req.created_at)}</td>
                    <td className="cell-strong">{req.requested_by}</td>
                    <td>
                      <div className="cell-strong">{req.note}</div>
                      {(req.items ?? []).length > 0 ? (
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                          {(req.items ?? [])
                            .map((it) => `${it.quantity} ${it.unit} ${it.material_name}`)
                            .join(' · ')}
                        </div>
                      ) : null}
                    </td>
                    <td>
                      <StatusPill label={req.status} tone={STATUS_TONES[req.status]} />
                    </td>
                    <td>
                      {req.status === 'pending' && isManager ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <button
                            type="button"
                            className="btn btn-success btn-sm"
                            disabled={decidingId === req.id}
                            onClick={() => void handleDecide(req.id, 'approved')}
                          >
                            <Check size={13} />
                            Approve
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger-outline btn-sm"
                            disabled={decidingId === req.id}
                            onClick={() => void handleDecide(req.id, 'rejected')}
                          >
                            <X size={13} />
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span style={{ whiteSpace: 'nowrap' }}>{formatShortDate(req.decided_at)}</span>
                      )}
                    </td>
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
