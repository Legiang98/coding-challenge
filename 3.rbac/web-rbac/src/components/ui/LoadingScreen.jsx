import { Box, CircularProgress, Typography } from '@mui/material'

export default function LoadingScreen({ message = 'Loading...' }) {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100vh',
                gap: 2
            }}
        >
            <CircularProgress size={60} />
            <Typography variant="h6">{message}</Typography>
        </Box>
    )
}
