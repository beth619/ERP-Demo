import { createContext, useContext } from 'react'
import type {
  Material,
  MaterialRequest,
  Movement,
  MovementType,
  Role,
  StockRow,
} from '../mock/data'

export interface ActiveUser {
  id: string
  full_name: string
  role: Role
  site_id: string
}

export interface RecordMovementInput {
  materialId: string
  type: MovementType
  quantity: number
  reference: string
  note: string
}

export interface CreateRequestInput {
  note: string
  items: { materialId: string; quantity: number }[]
}

export interface ActionResult {
  ok: boolean
  error?: string
}

export interface AppContextValue {
  isAuthenticated: boolean
  user: ActiveUser
  materials: Material[]
  stock: StockRow[]
  movementList: Movement[]
  requestList: MaterialRequest[]
  loading: boolean
  error: string | null
  refresh: () => Promise<void>
  loginAsRole: (role: Role) => Promise<ActionResult>
  loginWithCredentials: (email: string, password: string) => Promise<ActionResult>
  logout: () => void
  recordMovement: (input: RecordMovementInput) => Promise<ActionResult>
  createRequest: (input: CreateRequestInput) => Promise<ActionResult>
  decideRequest: (requestId: string, decision: 'approved' | 'rejected') => Promise<ActionResult>
}

export const AppContext = createContext<AppContextValue | null>(null)

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider')
  }
  return ctx
}
