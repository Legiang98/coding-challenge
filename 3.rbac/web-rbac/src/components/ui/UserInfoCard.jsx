import { Card, CardContent, Typography, Divider, Grid, Box, Chip } from '@mui/material'

export default function UserInfoCard({ userInfo }) {
    return (
        <Card sx={{ mb: 4 }}>
            <CardContent>
                <Typography variant="h6" gutterBottom>
                    User Information
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                        <Typography variant="body2" color="text.secondary">
                            Name:
                        </Typography>
                        <Typography variant="body1">{userInfo.name || 'N/A'}</Typography>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Typography variant="body2" color="text.secondary">
                            Email:
                        </Typography>
                        <Typography variant="body1">{userInfo.email || 'N/A'}</Typography>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Typography variant="body2" color="text.secondary">
                            User ID:
                        </Typography>
                        <Typography variant="body1" sx={{ fontFamily: 'monospace', fontSize: '0.9rem' }}>
                            {userInfo.id || 'N/A'}
                        </Typography>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            Roles:
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                            {userInfo.roles && userInfo.roles.length > 0 ? (
                                userInfo.roles.map((role) => (
                                    <Chip
                                        key={role}
                                        label={role}
                                        size="small"
                                        color={role === 'admin' ? 'error' : 'primary'}
                                    />
                                ))
                            ) : (
                                <Typography variant="body2">No roles assigned</Typography>
                            )}
                        </Box>
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    )
}
