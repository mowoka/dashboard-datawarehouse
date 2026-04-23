import { createContext, useContext } from 'react'

export interface IAuthContext {
  token: string | null
  login: (token: string) => void
  logout: () => void
}

export const AuthContext = createContext<IAuthContext>({
  token: null,
  login: () => {},
  logout: () => {},
})

export const useAuthContext = () => useContext(AuthContext)
