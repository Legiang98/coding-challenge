import { Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from '~/pages/Dashboard'
import Login from '~/pages/Login'
import { useAuth } from '~/hooks/useAuth'
import LoadingScreen from '~/components/ui/LoadingScreen'

function App() {
  const { initialized, authenticated } = useAuth()

  if (!initialized) {
    return <LoadingScreen message="Initializing authentication..." />
  }

  return (
    <Routes>
      <Route
        path="/"
        element={authenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/login"
        element={authenticated ? <Navigate to="/dashboard" replace /> : <Login />}
      />
      <Route
        path="/dashboard"
        element={authenticated ? <Dashboard /> : <Navigate to="/login" replace />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
