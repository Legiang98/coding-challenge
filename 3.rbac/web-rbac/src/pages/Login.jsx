import { useState } from 'react'
import { Box, Button, Card, CardContent, Typography, Container, TextField, Alert } from '@mui/material'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import { login } from '~/services/authService'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const user = await login(username, password)
      if (user) {
        toast.success('Login successful!')
        navigate('/dashboard')
      }
    } catch (error) {
      toast.error(error.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default'
      }}
    >
      <Container maxWidth="sm">
        <Card elevation={3} sx={{ p: 4, textAlign: 'center' }}>
          <CardContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
              <Box
                sx={{
                  bgcolor: 'primary.main',
                  color: 'white',
                  borderRadius: '50%',
                  p: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <LockOutlinedIcon sx={{ fontSize: 40 }} />
              </Box>

              <Typography variant="h4" component="h1" gutterBottom>
                RBAC Demo
              </Typography>

              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                Login to test the RBAC functionality.
              </Typography>

              <Box component="form" onSubmit={handleLogin} sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  fullWidth
                  label="Username"
                  variant="outlined"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin or user"
                  required
                />
                <TextField
                  fullWidth
                  label="Password"
                  type="password"
                  variant="outlined"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="admin123 or user123"
                  required
                />
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  type="submit"
                  disabled={loading}
                  fullWidth
                  sx={{ py: 1.5, mt: 1, fontSize: '1.1rem', textTransform: 'none' }}
                >
                  {loading ? 'Logging in...' : 'Login'}
                </Button>
              </Box>

              <Box sx={{ bgcolor: 'info.lighter', p: 2, borderRadius: 1, width: '100%', textAlign: 'left' }}>
                <Typography variant="body2" sx={{ mb: 1, fontWeight: 'bold' }}>
                  Demo Credentials:
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  • Admin: <code>admin / admin123</code>
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  • User: <code>user / user123</code>
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  )
}

export default Login
