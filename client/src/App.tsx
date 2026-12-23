import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { useApp } from './context/useApp'
import { Layout } from './components/Layout'
import BoqBilling from './pages/BoqBilling'
import Dashboard from './pages/Dashboard'
import Documents from './pages/Documents'
import Equipment from './pages/Equipment'
import JobCosting from './pages/JobCosting'
import Login from './pages/Login'
import Materials from './pages/Materials'
import Movements from './pages/Movements'
import Projects from './pages/Projects'
import ReportsAnalytics from './pages/ReportsAnalytics'
import Requests from './pages/Requests'
import SafetyHse from './pages/SafetyHse'
import Subcontractors from './pages/Subcontractors'

function AppRoutes() {
  const { isAuthenticated } = useApp()

  return (
    <Routes>
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />}
      />
      <Route
        path="/*"
        element={
          isAuthenticated ? (
            <Layout>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/job-costing" element={<JobCosting />} />
                <Route path="/subcontractors" element={<Subcontractors />} />
                <Route path="/boq-billing" element={<BoqBilling />} />
                <Route path="/equipment" element={<Equipment />} />
                <Route path="/materials" element={<Materials />} />
                <Route path="/movements" element={<Movements />} />
                <Route path="/requests" element={<Requests />} />
                <Route path="/safety" element={<SafetyHse />} />
                <Route path="/safety-hse" element={<Navigate to="/safety" replace />} />
                <Route path="/documents" element={<Documents />} />
                <Route path="/reports-analytics" element={<ReportsAnalytics />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
    </Routes>
  )
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  )
}
