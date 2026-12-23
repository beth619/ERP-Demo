import { useState } from 'react'
import {
  AlertCircle,
  Clock,
  Download,
  FileText,
  Folder,
  MoreHorizontal,
  Search,
  Upload,
} from 'lucide-react'
import { documentsData } from '../mock/data'
import { StatusPill, type PillTone } from '../components/Ui'

const DOC_STATUS_TONE: Record<string, PillTone> = {
  Approved: 'green',
  Pending: 'amber',
  Expired: 'red',
}

export default function Documents() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [page, setPage] = useState(1)
  const pageSize = 10

  const filtered = documentsData.documents.filter((doc) => {
    if (selectedCategory !== 'All' && doc.category !== selectedCategory) return false
    const q = search.trim().toLowerCase()
    if (!q) return true
    return (
      doc.name.toLowerCase().includes(q) ||
      doc.project.toLowerCase().includes(q) ||
      doc.version.toLowerCase().includes(q)
    )
  })

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const pagedDocs = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)

  return (
    <>
      <div className="page-header">
        <div className="page-title-group">
          <h1 className="page-title">Documents</h1>
          <p className="page-subtitle">Controlled drawings, test certificates, method statements, and permits</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-primary">
            <Upload size={15} />
            Upload Document
          </button>
        </div>
      </div>

      {/* Two alert banners */}
      <div className="grid-2">
        <div className="alert-banner alert-red">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <AlertCircle size={16} />
            <strong>3 Expired Documents</strong> — renewal required for active site compliance
          </span>
        </div>
        <div className="alert-banner alert-blue">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Clock size={16} />
            <strong>1 Pending Approval</strong> — awaiting lead engineer sign-off
          </span>
        </div>
      </div>

      <div className="grid-docs">
        {/* Left column: Categories + Recent Activity */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Categories</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <button
                type="button"
                className={`btn btn-sm ${selectedCategory === 'All' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ justifyContent: 'space-between', height: 34 }}
                onClick={() => {
                  setSelectedCategory('All')
                  setPage(1)
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Folder size={14} />
                  All Categories
                </span>
                <span>{documentsData.documents.length}</span>
              </button>

              {documentsData.categories.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  className={`btn btn-sm ${selectedCategory === cat.name ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ justifyContent: 'space-between', height: 34 }}
                  onClick={() => {
                    setSelectedCategory(cat.name)
                    setPage(1)
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <Folder size={14} />
                    {cat.name}
                  </span>
                  <span>{cat.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Recent Activity</h2>
            </div>
            <div className="activity-list">
              {documentsData.recentActivity.map((item) => (
                <div key={item.doc} className="activity-item">
                  <div className="activity-icon tone-blue">
                    <FileText size={15} />
                  </div>
                  <div className="activity-body">
                    <div className="activity-title">{item.action}</div>
                    <div className="activity-desc">{item.doc}</div>
                  </div>
                  <span className="activity-time">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Document Table */}
        <div className="card card-flush">
          <div className="table-toolbar">
            <div className="toolbar-left">
              <h2 className="card-title">Document Register</h2>
            </div>
            <div className="toolbar-right">
              <div className="table-search">
                <Search size={14} className="table-search-icon" />
                <input
                  type="text"
                  className="table-search-input"
                  placeholder="Search documents..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value)
                    setPage(1)
                  }}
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
                  <th>Document</th>
                  <th>Project</th>
                  <th>Version</th>
                  <th>Status</th>
                  <th>Modified</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pagedDocs.map((doc) => (
                  <tr key={doc.id}>
                    <td className="cell-strong">{doc.name}</td>
                    <td>{doc.project}</td>
                    <td>{doc.version}</td>
                    <td>
                      <StatusPill label={doc.status} tone={DOC_STATUS_TONE[doc.status] ?? 'grey'} />
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>{doc.modified}</td>
                    <td>
                      <button type="button" className="row-menu-btn" aria-label="Document actions">
                        <MoreHorizontal size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination-bar">
            <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
              Page {safePage} of {totalPages} ({filtered.length} files)
            </span>
            <div className="pagination-controls">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </button>
              <span className="page-size-pill">10</span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
