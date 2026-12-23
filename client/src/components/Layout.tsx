import { useState, type ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  ArrowLeftRight,
  BarChart3,
  Bell,
  Boxes,
  Calculator,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FileCheck2,
  FileText,
  FolderKanban,
  LayoutDashboard,
  MapPin,
  Search,
  ShieldCheck,
  Truck,
  Users,
} from 'lucide-react'
import { useApp } from '../context/useApp'
import { getInitials } from '../utils/format'

const SIDEBAR_LINKS = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Projects', to: '/projects', icon: FolderKanban },
  { label: 'Job Costing', to: '/job-costing', icon: Calculator },
  { label: 'Subcontractors', to: '/subcontractors', icon: Users },
  { label: 'BOQ & Billing', to: '/boq-billing', icon: FileCheck2 },
  { label: 'Equipment', to: '/equipment', icon: Truck },
  { label: 'Materials', to: '/materials', icon: Boxes },
  { label: 'Movements', to: '/movements', icon: ArrowLeftRight },
  { label: 'Requests', to: '/requests', icon: ClipboardList },
  { label: 'Safety & HSE', to: '/safety', icon: ShieldCheck },
  { label: 'Documents', to: '/documents', icon: FileText },
  { label: 'Reports & Analytics', to: '/reports-analytics', icon: BarChart3 },
]

export function Layout({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false)
  const [globalSearch, setGlobalSearch] = useState('')
  const { user, logout } = useApp()
  const navigate = useNavigate()

  const activeSite = 'Bole Apartments Site'

  return (
    <div className="app-shell">
      <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-left">
            <div className="brand-logo" aria-hidden="true">
              ED
            </div>
            {!collapsed && <span className="brand-name">ERP Demo</span>}
          </div>
          <button
            type="button"
            className="collapse-btn"
            onClick={() => setCollapsed((prev) => !prev)}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {SIDEBAR_LINKS.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={17} style={{ flexShrink: 0 }} />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            )
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-site-box" title={activeSite}>
            {collapsed ? (
              <MapPin size={16} color="var(--accent)" />
            ) : (
              <>
                <span className="sidebar-site-label">Active Site</span>
                <span className="sidebar-site-name">{activeSite}</span>
              </>
            )}
          </div>
        </div>
      </aside>

      <div className={`main-area ${collapsed ? 'sidebar-collapsed' : ''}`}>
        <header className="topbar">
          <div className="topbar-search">
            <Search size={15} className="topbar-search-icon" />
            <input
              type="text"
              className="topbar-search-input"
              placeholder="Search projects, materials, bills..."
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
            />
          </div>

          <div className="topbar-right">
            <button type="button" className="icon-btn" aria-label="Notifications" title="Notifications">
              <Bell size={17} />
              <span className="bell-dot" />
            </button>

            <button
              type="button"
              className="user-chip"
              onClick={() => {
                logout()
                navigate('/login')
              }}
              title="Sign out"
            >
              <span className="user-avatar">{getInitials(user.full_name)}</span>
              <span className="user-meta">
                <span className="user-name">{user.full_name}</span>
                <span className="user-role">{user.role}</span>
              </span>
            </button>
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>
    </div>
  )
}
