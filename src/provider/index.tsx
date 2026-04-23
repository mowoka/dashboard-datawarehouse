import { AuthProvider } from './auth/auth-provider'
import { SnackbarProvider } from './snackbar/snackbar'

interface IProviderProps {
  children: React.ReactNode
}

export default function Provider({ children }: IProviderProps) {
  return (
    <>
      <SnackbarProvider>
        <AuthProvider>{children}</AuthProvider>
      </SnackbarProvider>
    </>
  )
}
