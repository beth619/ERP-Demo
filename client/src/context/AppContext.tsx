import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { api, ApiError, clearToken, getToken, setToken } from '../lib/api'
import type {
  Material,
  MaterialRequest,
  Movement,
  MovementType,
  RequestStatus,
  Role,
  StockRow,
} from '../mock/data'
import {
  AppContext,
  type ActionResult,
  type ActiveUser,
  type CreateRequestInput,
  type RecordMovementInput,
} from './useApp'

const USER_KEY = 'erp_user'

const EMPTY_USER: ActiveUser = {
  id: '',
  full_name: '',
  role: 'engineer',
  site_id: '',
}

const DEMO_EMAILS: Record<Role, string> = {
  manager: 'manager@demo.com',
  storekeeper: 'store@demo.com',
  engineer: 'engineer@demo.com',
}

const DEMO_PASSWORD = 'demo1234'

interface ApiMaterialRow {
  id: string
  name: string
  category: string
  unit: string
  min_stock: string | number
}

interface ApiStockRow {
  name: string
  quantity: string | number
  unit: string
  min_stock: string | number
  is_low: boolean
}

interface ApiMovementRow {
  id: string
  type: MovementType
  quantity: string | number
  reference: string | null
  note: string | null
  created_at: string
  material: string
  unit: string
  recorded_by: string
}

interface ApiRequestItem {
  material: string
  unit: string
  quantity: number
}

interface ApiRequestRow {
  id: string
  status: RequestStatus
  note: string
  created_at: string
  decided_at: string | null
  requested_by: string
  decided_by: string | null
  items: ApiRequestItem[]
}

interface LoginResponse {
  token: string
  user: ActiveUser
}

function readStoredSession(): ActiveUser | null {
  const token = getToken()
  const rawUser = localStorage.getItem(USER_KEY)
  if (!token || !rawUser) {
    clearToken()
    localStorage.removeItem(USER_KEY)
    return null
  }
  try {
    const parsed = JSON.parse(rawUser) as Partial<ActiveUser>
    if (
      typeof parsed?.id === 'string' &&
      typeof parsed?.full_name === 'string' &&
      (parsed.role === 'manager' || parsed.role === 'storekeeper' || parsed.role === 'engineer') &&
      typeof parsed?.site_id === 'string'
    ) {
      return {
        id: parsed.id,
        full_name: parsed.full_name,
        role: parsed.role,
        site_id: parsed.site_id,
      }
    }
  } catch {
    // Ignore malformed JSON and treat as signed out.
  }
  clearToken()
  localStorage.removeItem(USER_KEY)
  return null
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [authUser, setAuthUser] = useState<ActiveUser | null>(() => readStoredSession())
  const [materials, setMaterials] = useState<Material[]>([])
  const [stock, setStock] = useState<StockRow[]>([])
  const [movementList, setMovementList] = useState<Movement[]>([])
  const [requestList, setRequestList] = useState<MaterialRequest[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const didLoginRef = useRef(false)

  const logout = useCallback(() => {
    clearToken()
    localStorage.removeItem(USER_KEY)
    didLoginRef.current = false
    setAuthUser(null)
    setMaterials([])
    setStock([])
    setMovementList([])
    setRequestList([])
    setError(null)
  }, [])

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [matRows, stockRows, movRows, reqRows] = await Promise.all([
        api.get<ApiMaterialRow[]>('/api/materials'),
        api.get<ApiStockRow[]>('/api/stock'),
        api.get<ApiMovementRow[]>('/api/movements'),
        api.get<ApiRequestRow[]>('/api/requests'),
      ])

      setMaterials(
        matRows.map((m) => ({
          id: m.id,
          name: m.name,
          category: m.category,
          unit: m.unit,
          min_stock: Number(m.min_stock),
        })),
      )

      setStock(
        stockRows
          .map((s) => ({
            name: s.name,
            quantity: Number(s.quantity),
            unit: s.unit,
            min_stock: Number(s.min_stock),
            is_low: Boolean(s.is_low),
          }))
          .sort((a, b) => a.name.localeCompare(b.name)),
      )

      setMovementList(
        movRows
          .map((m) => ({
            id: m.id,
            created_at: m.created_at,
            material: m.material,
            type: m.type,
            quantity: Number(m.quantity),
            unit: m.unit,
            reference: m.reference ?? '—',
            note: m.note ?? '—',
            recorded_by: m.recorded_by,
          }))
          .slice(0, 100),
      )

      setRequestList(
        reqRows.map((r) => ({
          id: r.id,
          created_at: r.created_at,
          requested_by_id: '',
          requested_by: r.requested_by,
          note: r.note,
          items: (r.items ?? []).map((it) => ({
            material_id: '',
            material_name: it.material,
            unit: it.unit,
            quantity: it.quantity,
          })),
          status: r.status,
          decided_at: r.decided_at,
        })),
      )
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.status === 401) {
          logout()
          return
        }
        setError(err.message)
      } else {
        setError('Failed to load store data')
      }
    } finally {
      setLoading(false)
    }
  }, [logout])

  useEffect(() => {
    if (!authUser || didLoginRef.current) return
    let active = true
    void Promise.resolve().then(() => {
      if (active) return refresh()
      return undefined
    })
    return () => {
      active = false
    }
  }, [authUser, refresh])

  const loginWithCredentials = async (email: string, password: string): Promise<ActionResult> => {
    try {
      const data = await api.post<LoginResponse>('/api/auth/login', { email, password })
      setToken(data.token)
      localStorage.setItem(USER_KEY, JSON.stringify(data.user))
      didLoginRef.current = true
      setAuthUser(data.user)
      await refresh()
      return { ok: true }
    } catch (err) {
      if (err instanceof ApiError) {
        return { ok: false, error: err.message }
      }
      return { ok: false, error: 'Unable to sign in' }
    }
  }

  const loginAsRole = async (role: Role): Promise<ActionResult> => {
    return loginWithCredentials(DEMO_EMAILS[role], DEMO_PASSWORD)
  }

  const recordMovement = async (input: RecordMovementInput): Promise<ActionResult> => {
    try {
      await api.post('/api/movements', {
        material_id: input.materialId,
        type: input.type,
        quantity: input.quantity,
        reference: input.reference,
        note: input.note,
      })
      await refresh()
      return { ok: true }
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.status === 401) logout()
        return { ok: false, error: err.message }
      }
      return { ok: false, error: 'Failed to record movement' }
    }
  }

  const createRequest = async (input: CreateRequestInput): Promise<ActionResult> => {
    try {
      await api.post('/api/requests', {
        note: input.note,
        items: input.items.map((item) => ({
          material_id: item.materialId,
          quantity: item.quantity,
        })),
      })
      await refresh()
      return { ok: true }
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.status === 401) logout()
        return { ok: false, error: err.message }
      }
      return { ok: false, error: 'Failed to create request' }
    }
  }

  const decideRequest = async (
    requestId: string,
    decision: 'approved' | 'rejected',
  ): Promise<ActionResult> => {
    try {
      await api.patch(`/api/requests/${requestId}`, { decision })
      await refresh()
      return { ok: true }
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.status === 401) logout()
        return { ok: false, error: err.message }
      }
      return { ok: false, error: 'Failed to update request' }
    }
  }

  return (
    <AppContext.Provider
      value={{
        isAuthenticated: authUser !== null,
        user: authUser ?? EMPTY_USER,
        materials,
        stock,
        movementList,
        requestList,
        loading,
        error,
        refresh,
        loginAsRole,
        loginWithCredentials,
        logout,
        recordMovement,
        createRequest,
        decideRequest,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}
