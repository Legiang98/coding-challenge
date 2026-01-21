// Author: giangledev: 
import { useEffect, useState } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CircularProgress from '@mui/material/CircularProgress'
import Divider from '@mui/material/Divider'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import authorizedAxiosInstance from '~/utils/authorizedAxios'
import { toast } from 'react-toastify'
import { API_ROOT } from '~/utils/constants'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchData = async () => {
      const res = await authorizedAxiosInstance.get(`${API_ROOT}/v1/dashboards/access`)
      const dataFromLocalStorage = localStorage.getItem('userInfo')
      console.log('Data from local storage:', JSON.parse(dataFromLocalStorage))
      setUser(res.data)
    }
    fetchData()
  }, [])

  const handleLogout = async () => {
    // Local storage handle
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('userInfo')

    //Cookies handle
    await authorizedAxiosInstance.delete(`${API_ROOT}/v1/users/logout`)

    toast.success('Logout successfully!')
    navigate('/login')
  }

  if (!user) {
    return (
      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        width: '100vw',
        height: '100vh'
      }}>
        <CircularProgress />
        <Typography>Loading dashboard user...</Typography>
      </Box>
    )
  }

  // Determine chip color based on role
  const getRoleColor = (role) => {
    switch (role) {
      case 'admin':
        return 'error'
      case 'moderator':
        return 'warning'
      case 'client':
        return 'success'
      default:
        return 'default'
    }
  }

  return (
    <Box sx={{
      maxWidth: '1120px',
      marginTop: '1em',
      display: 'flex',
      justifyContent: 'center',
      flexDirection: 'column',
      padding: '0 1em'
    }}>
      <Alert severity="info" sx={{ '.MuiAlert-message': { overflow: 'hidden' } }}>
        Đây là trang Dashboard sau khi user:&nbsp;
        <Typography variant="span" sx={{ fontWeight: 'bold', '&:hover': { color: '#fdba26' } }}>{user?.email}</Typography>
        &nbsp; đăng nhập thành công thì mới cho truy cập vào.
      </Alert>

      <Divider sx={{ my: 2 }} />

      {/* User Information Card */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h5" component="div" gutterBottom>
            User Information
          </Typography>
          <Box sx={{ mt: 2 }}>
            <Typography variant="body1" sx={{ mb: 1 }}>
              <strong>Email:</strong> {user?.email}
            </Typography>
            <Typography variant="body1" sx={{ mb: 1 }}>
              <strong>User ID:</strong> {user?.id}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <strong>Role:</strong>
              <Chip
                label={user?.role?.toUpperCase() || 'N/A'}
                color={getRoleColor(user?.role)}
                size="small"
              />
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Permissions Card */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h5" component="div" gutterBottom>
            Permissions & Access
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Based on your role: <strong>{user?.role}</strong>, you have the following permissions:
          </Typography>
          <Box sx={{ mt: 2 }}>
            {user?.role === 'admin' && (
              <Alert severity="success">
                ✅ Full system access - Admin privileges
              </Alert>
            )}
            {user?.role === 'moderator' && (
              <Alert severity="warning">
                ✅ Moderate content access - Moderator privileges
              </Alert>
            )}
            {user?.role === 'client' && (
              <Alert severity="info">
                ✅ Standard user access - Client privileges
              </Alert>
            )}
          </Box>
        </CardContent>
      </Card>

      <Button variant="contained" color="primary" size="large" onClick={handleLogout} sx={{ mt: 2 }}>
        Logout
      </Button>
    </Box>
  )
}

export default Dashboard
