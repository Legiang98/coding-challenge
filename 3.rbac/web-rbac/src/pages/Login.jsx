import { Box, Button, Card, CardContent, Typography, Container } from '@mui/material'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import { login } from '~/services/authService'

function Login() {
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
                This application demonstrates Role-Based Access Control (RBAC) using Keycloak
                authentication.
              </Typography>

              <Box sx={{ bgcolor: 'info.lighter', p: 2, borderRadius: 1, width: '100%' }}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  <strong>Authentication Method:</strong>
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  OAuth 2.0 / OIDC Authorization Code Flow with PKCE
                </Typography>
              </Box>

              <Button
                variant="contained"
                color="primary"
                size="large"
                fullWidth
                onClick={login}
                sx={{ py: 1.5, fontSize: '1.1rem', textTransform: 'none' }}
              >
                Login with Keycloak
              </Button>

              <Box sx={{ mt: 2 }}>
                <Typography variant="caption" color="text.secondary">
                  You will be redirected to Keycloak for authentication
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>

        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            After successful login, you will be able to:
          </Typography>
          <Typography variant="body2" color="text.secondary">
            • Call <code>/user</code> endpoint (requires authentication)
          </Typography>
          <Typography variant="body2" color="text.secondary">
            • Call <code>/admin</code> endpoint (requires admin role)
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}

export default Login
