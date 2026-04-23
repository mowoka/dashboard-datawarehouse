import { SnackbarProvider } from './snackbar/snackbar'

interface IProviderProps {
  children: React.ReactNode
}

export default function Provider({ children }: IProviderProps) {
  return (
    <>
      <SnackbarProvider>{children}</SnackbarProvider>
    </>
  )
}
