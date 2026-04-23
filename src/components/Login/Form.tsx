import {
  Box,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  Stack,
} from '@mui/material'
import FormField from '../FormField'
import { useState } from 'react'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useSnackbarContext } from '../../provider/snackbar/snackbar-context'
import { loginSchema } from '../../constant/login-schema'
import { useApiMutate } from '../../hooks/use-api-mutate'
import { API_PATHS, PAGE_PATHS } from '../../constant/paths'
import { useAuthContext } from '../../provider/auth/auth-context'
import { useNavigate } from 'react-router-dom'

export type LoginFormData = yup.InferType<typeof loginSchema>

export default function LoginForm() {
  const navigate = useNavigate()
  const { login } = useAuthContext()
  const snack = useSnackbarContext()

  const { mutate: submit, isPending: isSubmitting } = useApiMutate<{
    token: string
  }>({
    path: API_PATHS.LOGIN,
    mutationOptions: {
      onSuccess: async (res) => {
        console.log({ token: res.data.token })
        login(res.data.token)
        navigate(PAGE_PATHS.DASHBOARD)
      },
      onError: async (res) => {
        snack.showSnackbar({
          message: res?.message || 'Login failed',
          variant: 'error',
        })
      },
    },
  })

  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
  })

  const onSubmit = (data: LoginFormData) => {
    submit(data)
  }

  return (
    <Box>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={2.5}>
          <FormField
            label="Email address"
            error={!!errors.email}
            helperText={errors.email?.message}
            inputProps={{
              type: 'email',
              autoComplete: 'email',
              autoFocus: true,
              ...register('email'),
            }}
          />

          <FormField
            label="Password"
            error={!!errors.password}
            helperText={errors.password?.message}
            inputProps={{
              type: showPassword ? 'text' : 'password',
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
              ...register('password'),
            }}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={isSubmitting}
            startIcon={
              isSubmitting ? (
                <CircularProgress size={20} color="inherit" />
              ) : null
            }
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
      </form>
    </Box>
  )
}
