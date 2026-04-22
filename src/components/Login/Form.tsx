import { Box, Button, IconButton, InputAdornment, Stack } from '@mui/material'
import FormField from '../FormField'
import { useState } from 'react'
import { Visibility, VisibilityOff } from '@mui/icons-material'

interface LoginFormProps {
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void
}

export default function LoginForm({ onSubmit }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false)
  return (
    <Box component="form" onSubmit={onSubmit}>
      <Stack spacing={2.5}>
        <FormField
          label="Email address"
          inputProps={{
            type: 'email',
            required: true,
            autoComplete: 'email',
            autoFocus: true,
          }}
        />

        <FormField
          label="Password"
          inputProps={{
            type: showPassword ? 'text' : 'password',
            required: true,
            autoComplete: 'current-password',
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword((v) => !v)}
                  edge="end"
                  aria-label="toggle password visibility"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          sx={{
            py: 1.4,
            fontWeight: 600,
            fontSize: '1rem',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #5a6fd6 0%, #6a4292 100%)',
            },
          }}
        >
          Sign In
        </Button>
      </Stack>
    </Box>
  )
}
