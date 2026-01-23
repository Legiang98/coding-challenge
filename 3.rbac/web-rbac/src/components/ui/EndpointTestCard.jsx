import { Paper, Box, Typography, Button } from '@mui/material'
import ApiResultAlert from './ApiResultAlert'

export default function EndpointTestCard({
    title,
    description,
    icon: Icon,
    iconColor,
    buttonText,
    buttonColor,
    onTest,
    loading,
    result
}) {
    return (
        <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Icon sx={{ mr: 1, color: iconColor }} />
                <Typography variant="h6">{title}</Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {description}
            </Typography>
            <Button
                variant="contained"
                color={buttonColor}
                fullWidth
                onClick={onTest}
                disabled={loading}
            >
                {loading ? 'Loading...' : buttonText}
            </Button>
            <ApiResultAlert result={result} />
        </Paper>
    )
}
