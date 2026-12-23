import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, HardHat, Loader2, Shield, UserCheck } from 'lucide-react'
import { useApp } from '../context/useApp'
import type { Role } from '../mock/data'

export default function Login() {
  const { loginAsRole, loginWithCredentials } = useApp()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSignIn = async () => {
    setError(null)
    setLoading(true)
    const result = await loginWithCredentials(email, password)
    setLoading(false)
    if (!result.ok) {
      setError(result.error ?? 'Unable to sign in')
      return
    }
    navigate('/dashboard')
  }

  const handleQuickRole = async (role: Role) => {
    setError(null)
    setLoading(true)
    const result = await loginAsRole(role)
    setLoading(false)
    if (!result.ok) {
      setError(result.error ?? 'Unable to sign in')
      return
    }
    navigate('/dashboard')
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <div className="brand-logo" aria-hidden="true">
            ED
          </div>
          <div>
            <h1 className="page-title" style={{ fontSize: 20 }}>
              ERP Demo
            </h1>
            <p className="page-subtitle">Construction Site Materials Store</p>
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

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="field-group">
            <label className="field-label" htmlFor="login-email">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              className="field-input"
              placeholder="manager@demo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="login-password">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              className="field-input"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%', height: 40 }}
            onClick={handleSignIn}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 size={16} /> Signing in...
              </>
            ) : (
              'Sign in'
            )}
          </button>
        </div>

        <div className="login-divider">Quick role access</div>

        <div className="role-buttons">
          <button
            type="button"
            className="btn btn-secondary"
            style={{ width: '100%', justifyContent: 'flex-start', paddingLeft: 14 }}
            onClick={() => handleQuickRole('manager')}
            disabled={loading}
          >
            <Shield size={16} color="var(--accent)" />
            Continue as Manager
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ width: '100%', justifyContent: 'flex-start', paddingLeft: 14 }}
            onClick={() => handleQuickRole('storekeeper')}
            disabled={loading}
          >
            <UserCheck size={16} color="var(--chart-blue)" />
            Continue as Storekeeper
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ width: '100%', justifyContent: 'flex-start', paddingLeft: 14 }}
            onClick={() => handleQuickRole('engineer')}
            disabled={loading}
          >
            <HardHat size={16} color="var(--success)" />
            Continue as Engineer
          </button>
        </div>
      </div>
    </div>
  )
}
