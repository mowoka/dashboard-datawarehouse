import { Stack, Box, Typography } from '@mui/material'
import { LockOutlined } from '@mui/icons-material'

export function Header() {
  return (
    <Stack
      spacing={2}
      sx={{
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 3,
      }}
    >
      <Box
        sx={{
          width: 52,
          height: 52,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <LockOutlined sx={{ color: 'white', fontSize: 26 }} />
      </Box>
      <Typography variant="h5" component={'h5'} align="center">
        Warehouse Dashboard
      </Typography>
      <Typography variant="body2" color="text.secondary" align="center">
        Sign in to your account to continue
      </Typography>
    </Stack>
  )
}
