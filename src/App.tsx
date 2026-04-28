import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import ProductPage from './pages/ProductPage'
import InventoryPage from './pages/InventoryPage'
import { PrivateRoute } from './components/PrivateRoute'
import DashboardLayout from './components/layout/DashboardLayout'
import { PAGE_PATHS } from './constant/paths'
import UserPage from './pages/UserPage'
import CreateUserPage from './pages/CreateUserPage'
import CreateProductPage from './pages/CreateProductPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={PAGE_PATHS.LOGIN} replace />} />
      <Route path={PAGE_PATHS.LOGIN} element={<LoginPage />} />
      <Route element={<PrivateRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path={PAGE_PATHS.DASHBOARD} element={<DashboardPage />} />
          <Route path={PAGE_PATHS.PRODUCT} element={<ProductPage />} />
          <Route
            path={PAGE_PATHS.CREATE_PRODUCT}
            element={<CreateProductPage />}
          />
          <Route path={PAGE_PATHS.INVENTORY} element={<InventoryPage />} />
          <Route path={PAGE_PATHS.USER} element={<UserPage />} />
          <Route path={PAGE_PATHS.CREATE_USER} element={<CreateUserPage />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default App
