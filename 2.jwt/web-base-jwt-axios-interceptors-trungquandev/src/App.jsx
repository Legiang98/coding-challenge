// Author: TrungQuanDev: https://youtube.com/@trungquandev
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from '~/pages/Login'
import Dashboard from '~/pages/Dashboard'
import Register from '~/pages/Register'
import { Outlet } from 'react-router-dom'

const ProtectedRoute = () => {
  const accessToken = localStorage.getItem('accessToken')
  if (!accessToken) {
    return <Navigate to="/login" replace={true} />
  }
  return < Outlet />
}

const PublicRoute = () => {
  const accessToken = localStorage.getItem('accessToken')
  console.log('accessToken', accessToken)
  if (accessToken) {
    return <Navigate to="/dashboard" replace={true} />
  }
  return < Outlet />
}

function App() {
  return (
    <Routes>
      <Route path='/' element={
        <Navigate to="/login" replace={true} />
      } />

      <Route element={<ProtectedRoute />}>
        <Route path='/dashboard' element={<Dashboard />} />
      </Route>

      <Route element={<PublicRoute />}>
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
      </Route>

    </Routes>

  )
}

export default App
