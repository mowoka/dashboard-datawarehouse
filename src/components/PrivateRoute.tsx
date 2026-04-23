import { Navigate, Outlet } from 'react-router-dom'
import { useAuthContext } from '../provider/auth/auth-context'

export function PrivateRoute() {
  const { token } = useAuthContext()
  return token ? <Outlet /> : <Navigate to="/login" />
}
