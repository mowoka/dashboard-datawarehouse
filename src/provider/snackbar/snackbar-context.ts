import { createContext, useContext } from 'react'

export interface ISnackbarProps {
  message: string
  variant: 'success' | 'error' | 'warning' | 'info'
}

export interface ISnackbarContext {
  showSnackbar: (props: ISnackbarProps) => void
  hideSnackbar: () => void
}

export const SnackbarContext = createContext<ISnackbarContext>({
  showSnackbar: () => {},
  hideSnackbar: () => {},
})

export const useSnackbarContext = () => useContext(SnackbarContext)
