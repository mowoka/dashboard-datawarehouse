import { useNavigate } from 'react-router-dom'
import { Box, Container, Paper } from '@mui/material'
import LoginForm from '../components/Login/Form'
import { Header } from '../components/Login/Header'

export default function LoginPage() {
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    navigate('/dashboard')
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
          <LoginForm onSubmit={handleSubmit} />
        </Paper>
      </Container>
    </Box>
  )
}
