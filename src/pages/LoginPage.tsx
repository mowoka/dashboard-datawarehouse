import { Box, Container, Paper } from '@mui/material'
import LoginForm from '../components/Login/Form'
import { Header } from '../components/Login/Header'
import { useAuthContext } from '../provider/auth/auth-context'
import { Navigate } from 'react-router-dom'

export default function LoginPage() {
  const { token } = useAuthContext()

  if (token) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      }}
    >
      <Container maxWidth="xs">
        <Paper
          elevation={24}
          sx={{
            p: 4,
            borderRadius: 3,
            backdropFilter: 'blur(10px)',
          }}
        >
          <Header />
          <LoginForm />
        </Paper>
      </Container>
    </Box>
  )
}
