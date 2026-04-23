import { Alert, Snackbar } from '@mui/material'
import { SnackbarContext, type ISnackbarProps } from './snackbar-context'
import { useState } from 'react'

export function SnackbarProvider({ children }: { children: React.ReactNode }) {
  const [show, setShow] = useState(false)
  const [message, setMessage] = useState('')
  const [variant, setVariant] = useState<
    'success' | 'error' | 'warning' | 'info'
  >('success')

  const handleShowSnackbar = (props: ISnackbarProps) => {
    setShow(true)
    setMessage(props.message)
    setVariant(props.variant)
  }
  const handleHideSnackbar = () => setShow(false)

  return (
    <SnackbarContext.Provider
      value={{
        showSnackbar: handleShowSnackbar,
        hideSnackbar: handleHideSnackbar,
      }}
    >
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={show}
        autoHideDuration={5000}
        onClose={handleHideSnackbar}
      >
        <Alert severity={variant} sx={{ width: '100%' }} variant="filled">
          {message}
        </Alert>
      </Snackbar>
      {children}
    </SnackbarContext.Provider>
  )
}
