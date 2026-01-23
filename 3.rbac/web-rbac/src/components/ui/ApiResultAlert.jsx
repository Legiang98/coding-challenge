import { Alert, Typography, Box } from '@mui/material'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ErrorIcon from '@mui/icons-material/Error'
import BlockIcon from '@mui/icons-material/Block'

const STATUS_CONFIG = {
    200: {
        severity: 'success',
        icon: CheckCircleIcon,
        title: '✅ Authorized',
        getMessage: (data) => data.message
    },
    401: {
        severity: 'error',
        icon: ErrorIcon,
        title: '🚫 Unauthorized',
        getMessage: (_, error) => error || 'Invalid or expired token. Please login again.'
    },
    403: {
        severity: 'warning',
        icon: BlockIcon,
        title: '⛔ Forbidden',
        getMessage: (_, error) => error || 'You do not have permission to access this resource. Admin role required.'
    }
}

export default function ApiResultAlert({ result }) {
    if (!result) return null

    const { success, status, data, error } = result
    const config = STATUS_CONFIG[status]

    if (!config) {
        return (
            <Alert severity="error" sx={{ mt: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                    ❌ Error (HTTP {status || 'Unknown'})
                </Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                    {error || 'An unexpected error occurred.'}
                </Typography>
            </Alert>
        )
    }

    const Icon = config.icon

    return (
        <Alert severity={config.severity} icon={<Icon />} sx={{ mt: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                {config.title} (HTTP {status})
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
                {config.getMessage(data, error)}
            </Typography>
            {data?.user && (
                <Box sx={{ mt: 1 }}>
                    <Typography variant="caption">User ID: {data.user.id}</Typography>
                </Box>
            )}
            {data?.admin && (
                <Box sx={{ mt: 1 }}>
                    <Typography variant="caption">Admin ID: {data.admin.id}</Typography>
                </Box>
            )}
        </Alert>
    )
}
