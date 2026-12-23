import { useMemo, useState } from 'react'
import {
  AlertCircle,
  AlertTriangle,
  Boxes,
  BrickWall,
  ClipboardCheck,
  Download,
  Hammer,
  Layers,
  Loader2,
  Mountain,
  PaintBucket,
  RefreshCw,
  Search,
  TrendingUp,
} from 'lucide-react'
import { useApp } from '../context/useApp'
import { materialExtras, type MaterialCategory } from '../mock/data'
import { KpiCard, StatusPill } from '../components/Ui'

type StockTab = 'All Items' | 'In Stock' | 'Low Stock' | 'Out-Of-Stock'
type CategoryFilter = 'All Items' | MaterialCategory

const CATEGORY_CARDS: { label: CategoryFilter; icon: typeof Boxes }[] = [
  { label: 'All Items', icon: Boxes },
  { label: 'Cement', icon: Layers },
  { label: 'Steel & Rebar', icon: Hammer },
  { label: 'Aggregates', icon: Mountain },
  { label: 'Bricks & Blocks', icon: BrickWall },
  { label: 'Finishing Materials', icon: PaintBucket },
]

const DB_CATEGORY_MAP: Record<string, MaterialCategory> = {
  Binder: 'Cement',
  Steel: 'Steel & Rebar',
  Aggregate: 'Aggregates',
  Masonry: 'Bricks & Blocks',
  Finishing: 'Finishing Materials',
}

export default function Materials() {
  const { stock, materials, loading, error, refresh } = useApp()
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All Items')
  const [tab, setTab] = useState<StockTab>('All Items')
  const [search, setSearch] = useState('')

  const extrasByName = useMemo(
    () => new Map(materialExtras.map((extra) => [extra.name, extra])),
    [],
  )

  const materialsByName = useMemo(
    () => new Map(materials.map((mat) => [mat.name, mat])),
    [materials],
  )

  const enrichedRows = useMemo(
    () =>
      stock.map((row) => {
        const extra = extrasByName.get(row.name)
        const mat = materialsByName.get(row.name)
        const mappedCategory = mat?.category ? DB_CATEGORY_MAP[mat.category] : undefined
        return {
          ...row,
          sku: extra?.sku ?? '—',
          category: mappedCategory ?? extra?.category ?? ('Finishing Materials' as MaterialCategory),
          location: extra?.location ?? 'Main Store',
          value: extra?.value ?? '0',
        }
      }),
    [stock, extrasByName, materialsByName],
  )

  const totalItems = stock.length
  const lowStockItems = stock.filter((row) => row.is_low).length

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      'All Items': enrichedRows.length,
      Cement: 0,
      'Steel & Rebar': 0,
      Aggregates: 0,
      'Bricks & Blocks': 0,
      'Finishing Materials': 0,
    }
    for (const row of enrichedRows) {
      counts[row.category] = (counts[row.category] ?? 0) + 1
    }
    return counts
  }, [enrichedRows])

  const filteredRows = useMemo(() => {
    const query = search.trim().toLowerCase()
    return enrichedRows
      .filter((row) => {
        if (selectedCategory !== 'All Items' && row.category !== selectedCategory) return false
        if (tab === 'In Stock' && (row.is_low || row.quantity === 0)) return false
        if (tab === 'Low Stock' && !row.is_low) return false
        if (tab === 'Out-Of-Stock' && row.quantity !== 0) return false
        if (
          query &&
          !row.name.toLowerCase().includes(query) &&
          !row.sku.toLowerCase().includes(query) &&
          !row.category.toLowerCase().includes(query) &&
          !row.location.toLowerCase().includes(query)
        ) {
          return false
        }
        return true
      })
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [enrichedRows, selectedCategory, tab, search])

  const handleRefresh = () => {
    void refresh()
  }

  return (
    <>
      <div className="page-header">
        <div className="page-title-group">
          <h1 className="page-title">Materials Inventory</h1>
          <p className="page-subtitle">Construction material stock levels and procurement tracking</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn-secondary" onClick={handleRefresh}>
            <RefreshCw size={15} />
            Refresh
          </button>
          <button type="button" className="btn btn-secondary">
            <Download size={15} />
            Export
          </button>
        </div>
      </div>

      {error ? (
        <div className="alert-banner alert-red" role="alert">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <AlertCircle size={16} />
            {error}
          </span>
        </div>
      ) : null}

      <div className="grid-4">
        <KpiCard
          label="Total Items"
          value={totalItems}
          unit="SKUs"
          change="Tracked in site store"
          icon={<Boxes size={19} />}
          tone="blue"
        />
        <KpiCard
          label="Monthly Consumption"
          value="2.8 Cr"
          unit="units"
          change="Rolling 30-day usage"
          icon={<TrendingUp size={19} />}
          tone="accent"
        />
        <KpiCard
          label="Low Stock Items"
          value={lowStockItems}
          unit="items"
          change={lowStockItems > 0 ? 'At or below ROP threshold' : 'All items above ROP'}
          icon={<AlertTriangle size={19} />}
          tone={lowStockItems > 0 ? 'red' : 'green'}
        />
        <KpiCard
          label="Pending POs"
          value={15}
          unit="orders"
          change="Awaiting supplier delivery"
          icon={<ClipboardCheck size={19} />}
          tone="amber"
        />
      </div>

      <div className="grid-6" role="group" aria-label="Material categories">
        {CATEGORY_CARDS.map((cat) => {
          const Icon = cat.icon
          const active = selectedCategory === cat.label
          return (
            <button
              key={cat.label}
              type="button"
              className={`category-card ${active ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.label)}
            >
              <div className="category-card-top">
                <span className="category-card-icon">
                  <Icon size={15} />
                </span>
                <span className="category-card-count">{categoryCounts[cat.label]}</span>
              </div>
              <span className="category-card-label">{cat.label}</span>
            </button>
          )
        })}
      </div>

      <div className="card card-flush">
        <div className="table-toolbar">
          <div className="toolbar-left">
            <div className="tabs-bar" role="tablist" aria-label="Stock status filter">
              {(['All Items', 'In Stock', 'Low Stock', 'Out-Of-Stock'] as StockTab[]).map((t) => (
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
                placeholder="Search item, SKU, or batch..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        {loading ? (
          <div className="state-box">
            <Loader2 size={22} />
            <div className="state-title">Loading materials...</div>
          </div>
        ) : filteredRows.length === 0 ? (
          <div className="state-box">
            <Boxes size={24} />
            <div className="state-title">No materials found</div>
            <div>Try switching category cards, status tabs, or clearing your search filter.</div>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>SKU</th>
                  <th>Category</th>
                  <th>Stock Level</th>
                  <th>Location / Lot / Batch</th>
                  <th className="th-right">Value (units)</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredRows.map((row) => {
                  const maxScale = Math.max(row.min_stock * 2, row.quantity, 1)
                  const fillPct = Math.min(100, Math.round((row.quantity / maxScale) * 100))
                  const fillClass =
                    row.quantity === 0 || row.is_low ? 'red' : 'green'

                  return (
                    <tr key={row.name}>
                      <td className="cell-strong">{row.name}</td>
                      <td className="cell-muted" style={{ whiteSpace: 'nowrap' }}>
                        {row.sku}
                      </td>
                      <td>{row.category}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 210 }}>
                          <div style={{ flex: 1, minWidth: 96 }}>
                            <div
                              className="progress-track"
                              title={`Current: ${row.quantity} ${row.unit} · ROP: ${row.min_stock} ${row.unit}`}
                            >
                              <div
                                className={`progress-fill ${fillClass}`}
                                style={{ width: `${fillPct}%` }}
                              />
                            </div>
                          </div>
                          <div style={{ whiteSpace: 'nowrap', fontSize: 12.5 }}>
                            <span className="cell-strong" style={{ fontVariantNumeric: 'tabular-nums' }}>
                              {row.quantity.toLocaleString()} {row.unit}
                            </span>
                            <span className="cell-muted" style={{ marginLeft: 6, fontSize: 11.5 }}>
                              (ROP {row.min_stock.toLocaleString()})
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="cell-muted">{row.location}</td>
                      <td className="num-col cell-strong">{row.value}</td>
                      <td>
                        {row.quantity === 0 ? (
                          <StatusPill label="Out of Stock" tone="red" />
                        ) : row.is_low ? (
                          <StatusPill label="Low Stock" tone="red" />
                        ) : (
                          <StatusPill label="In Stock" tone="green" />
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  )
}
