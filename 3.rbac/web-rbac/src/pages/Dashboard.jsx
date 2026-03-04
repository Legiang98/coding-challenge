import { Box, Button, Typography, Container, Alert, Grid } from '@mui/material'
import PersonIcon from '@mui/icons-material/Person'
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings'
import LogoutIcon from '@mui/icons-material/Logout'
import { logout, getUserInfo } from '~/services/authService'
import { getUserData, getAdminData } from '~/services/apiService'
import { useApi } from '~/hooks/useApi'
import UserInfoCard from '~/components/ui/UserInfoCard'
import EndpointTestCard from '~/components/ui/EndpointTestCard'

function Dashboard() {
  const userInfo = getUserInfo()
  const userEndpoint = useApi(getUserData)
  const adminEndpoint = useApi(getAdminData)

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 4 }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h4" component="h1">
            RBAC Dashboard
          </Typography>
          <Button variant="outlined" color="error" startIcon={<LogoutIcon />} onClick={logout}>
            {/* TODO: Implement logout in authService.js */}
            Logout
          </Button>
        </Box>

        <UserInfoCard userInfo={userInfo} />

        <Typography variant="h5" sx={{ mb: 3 }}>
          Test Backend Endpoints
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <EndpointTestCard
              title="/user Endpoint"
              description="This endpoint requires authentication. Any authenticated user should be able to access it."
              icon={PersonIcon}
              iconColor="primary.main"
              buttonText="Test /user Endpoint"
              buttonColor="primary"
              onTest={userEndpoint.execute}
              loading={userEndpoint.loading}
              result={userEndpoint.result}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <EndpointTestCard
              title="/admin Endpoint"
              description="This endpoint requires the admin role. Users without this role will receive a 403 Forbidden error."
              icon={AdminPanelSettingsIcon}
              iconColor="error.main"
              buttonText="Test /admin Endpoint"
              buttonColor="error"
              onTest={adminEndpoint.execute}
              loading={adminEndpoint.loading}
              result={adminEndpoint.result}
            />
          </Grid>
        </Grid>

        <Box sx={{ mt: 4 }}>
          <Alert severity="info">
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
              About RBAC Testing
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              • <strong>200 OK:</strong> Request successful - You have the required permissions
            </Typography>
            <Typography variant="body2">
              • <strong>401 Unauthorized:</strong> Invalid or expired token - Authentication failed
            </Typography>
            <Typography variant="body2">
              • <strong>403 Forbidden:</strong> Insufficient permissions - You lack the required role
            </Typography>
          </Alert>
        </Box>
      </Container>
    </Box>
  )
}

export default Dashboard
