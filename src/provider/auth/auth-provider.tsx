import { useState } from 'react'
import { AuthContext } from './auth-context'
import { AUTH_TOKEN_KEY } from '../../constant/global'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(
    () => localStorage.getItem(AUTH_TOKEN_KEY) || null
  )

  const login = (newToken: string) => {
    localStorage.setItem(AUTH_TOKEN_KEY, newToken)
    setToken(newToken)
  }

  const logout = () => {
    localStorage.removeItem(AUTH_TOKEN_KEY)
    setToken(null)
  }

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
