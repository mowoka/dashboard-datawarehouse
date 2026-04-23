import {
  Box,
  Divider,
  Drawer,
  IconButton,
  Stack,
  Typography,
} from '@mui/material'
import {
  Dashboard as DashboardIcon,
  Inventory2 as InventoryIcon,
  Store as ProductIcon,
  ChevronLeft,
  Menu as MenuIcon,
  Person,
} from '@mui/icons-material'
import { API_PATHS, PAGE_PATHS } from '../../constant/paths'
import SidebarNav from './SidebarNav'
import { useApiGet } from '../../hooks/use-api-get'
import type { UserModel } from '../../types/type-model'
import { QUERY_KEYS } from '../../constant/query-keys'

const DRAWER_WIDTH = 240
const DRAWER_MINI_WIDTH = 64

const navItems = [
  { label: 'Dashboard', icon: <DashboardIcon />, path: PAGE_PATHS.DASHBOARD },
  { label: 'Product', icon: <ProductIcon />, path: PAGE_PATHS.PRODUCT },
  { label: 'Inventory', icon: <InventoryIcon />, path: PAGE_PATHS.INVENTORY },
]

const AdminMenu = [{ label: 'User', icon: <Person />, path: PAGE_PATHS.USER }]

interface SidebarProps {
  open: boolean
  mobileOpen: boolean
  onToggle: () => void
  onMobileClose: () => void
}

export default function Sidebar({
  open,
  mobileOpen,
  onToggle,
  onMobileClose,
}: SidebarProps) {
  const { data: profileData, isFetching: isProfileLoading } =
    useApiGet<UserModel>({
      path: API_PATHS.PROFILE,
      queryKey: QUERY_KEYS.PROFILE.base(),
      params: {},
    })

  const profile = profileData?.data

  const menu = [
    ...navItems,
    ...(profile?.role.toLowerCase() === 'admin' ? AdminMenu : []),
  ]

  const drawerContent = (showToggle = true) => (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Box
        sx={{
          px: 2,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: open ? 'space-between' : 'center',
          minHeight: 64,
          flexShrink: 0,
        }}
      >
        {open && (
          <Stack
            sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              columnGap: 2,
            }}
          >
            <DashboardIcon sx={{ color: 'white', fontSize: 22 }} color="info" />
            <Typography
              variant="h6"
              component={'h6'}
              sx={{ color: 'white' }}
              noWrap
            >
              Storage
            </Typography>
          </Stack>
        )}
        {showToggle && (
          <IconButton onClick={onToggle} sx={{ color: 'white' }}>
            {open ? <ChevronLeft /> : <MenuIcon />}
          </IconButton>
        )}
      </Box>

      <Divider />

      {/* Nav items */}
      <SidebarNav navItems={menu} open={open} isLoading={isProfileLoading} />
    </Box>
  )

  return (
    <Box
      component="nav"
      sx={{
        width: { md: open ? DRAWER_WIDTH : DRAWER_MINI_WIDTH },
        flexShrink: { md: 0 },
        transition: (theme) =>
          theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: open
              ? theme.transitions.duration.enteringScreen
              : theme.transitions.duration.leavingScreen,
          }),
      }}
    >
      {/* Mobile temporary drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
          },
        }}
      >
        {drawerContent(false)}
      </Drawer>

      {/* Desktop permanent collapsible drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': {
            width: open ? DRAWER_WIDTH : DRAWER_MINI_WIDTH,
            boxSizing: 'border-box',
            overflowX: 'hidden',
            transition: (theme) =>
              theme.transitions.create('width', {
                easing: theme.transitions.easing.sharp,
                duration: open
                  ? theme.transitions.duration.enteringScreen
                  : theme.transitions.duration.leavingScreen,
              }),
          },
        }}
        open
      >
        {drawerContent()}
      </Drawer>
    </Box>
  )
}
