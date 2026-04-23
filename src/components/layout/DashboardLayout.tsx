import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import {
  AppBar,
  Avatar,
  Box,
  CircularProgress,
  Divider,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Skeleton,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material'
import { Logout, Menu as MenuIcon } from '@mui/icons-material'
import { useAuthContext } from '../../provider/auth/auth-context'
import Sidebar from './Sidebar'
import { API_PATHS, PAGE_PATHS } from '../../constant/paths'
import { useApiMutate } from '../../hooks/use-api-mutate'
import { useSnackbarContext } from '../../provider/snackbar/snackbar-context'
import { useApiGet } from '../../hooks/use-api-get'
import { QUERY_KEYS } from '../../constant/query-keys'
import type { UserModel } from '../../types/type-model'
import { getFirstCapital } from '../../utils/func'

export default function DashboardLayout() {
  const navigate = useNavigate()
  const { logout } = useAuthContext()
  const snack = useSnackbarContext()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

  const { data: profileData, isFetching: isProfileLoading } =
    useApiGet<UserModel>({
      path: API_PATHS.PROFILE,
      queryKey: QUERY_KEYS.PROFILE.base(),
      params: {},
    })

  const { mutate: submitLogout, isPending: isLogoutPending } = useApiMutate({
    path: API_PATHS.LOGOUT,
    mutationOptions: {
      onSuccess: () => {
        logout()
        navigate(PAGE_PATHS.LOGIN)
      },
      onError: async (res) => {
        snack.showSnackbar({
          variant: 'error',
          message: res.message || 'Logout failed',
        })
      },
    },
  })

  const isLoading = isProfileLoading
  const profile = profileData?.data

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f4f6fb' }}>
      <Sidebar
        open={sidebarOpen}
        mobileOpen={mobileOpen}
        onToggle={() => setSidebarOpen((prev) => !prev)}
        onMobileClose={() => setMobileOpen(false)}
      />

      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          transition: (theme) =>
            theme.transitions.create('margin', {
              easing: theme.transitions.easing.sharp,
              duration: sidebarOpen
                ? theme.transitions.duration.enteringScreen
                : theme.transitions.duration.leavingScreen,
            }),
        }}
      >
        {/* Topbar */}
        <AppBar
          position="sticky"
          elevation={0}
          sx={{
            background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
            color: 'white',
          }}
        >
          <Toolbar>
            {/* Mobile menu button */}
            <IconButton
              edge="start"
              onClick={() => setMobileOpen(true)}
              sx={{ mr: 2, display: { md: 'none' }, color: 'white' }}
            >
              <MenuIcon />
            </IconButton>

            <Box sx={{ flex: 1 }} />

            <Stack
              sx={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 2,
              }}
            >
              {isLoading ? (
                <Skeleton variant="circular" width={34} height={34} />
              ) : (
                <Tooltip title="Account">
                  <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
                    <Avatar
                      sx={{
                        width: 34,
                        height: 34,
                        bgcolor: 'white',
                        color: '#764ba2',
                        fontSize: 14,
                        fontWeight: 700,
                      }}
                    >
                      {getFirstCapital(profile?.name || '')}
                    </Avatar>
                  </IconButton>
                </Tooltip>
              )}
            </Stack>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
              <MenuItem disabled>
                <Stack>
                  <Typography variant="subtitle2">
                    {profile?.role} - {profile?.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {profile?.email}
                  </Typography>
                </Stack>
              </MenuItem>
              <Divider />
              <MenuItem
                onClick={() => submitLogout(null)}
                disabled={isLogoutPending}
              >
                <ListItemIcon>
                  {isLogoutPending ? (
                    <CircularProgress size={20} />
                  ) : (
                    <Logout fontSize="small" />
                  )}
                </ListItemIcon>
                Logout
              </MenuItem>
            </Menu>
          </Toolbar>
        </AppBar>

        {/* Page content */}
        <Box component="main" sx={{ flex: 1, p: 3, overflow: 'auto' }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  )
}
