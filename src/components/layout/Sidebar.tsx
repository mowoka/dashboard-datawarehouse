import {
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material'
import {
  Dashboard as DashboardIcon,
  Inventory2 as InventoryIcon,
  Store as ProductIcon,
  ChevronLeft,
  Menu as MenuIcon,
} from '@mui/icons-material'
import { useLocation, useNavigate } from 'react-router-dom'
import { PAGE_PATHS } from '../../constant/paths'

const DRAWER_WIDTH = 240
const DRAWER_MINI_WIDTH = 64

const navItems = [
  { label: 'Dashboard', icon: <DashboardIcon />, path: PAGE_PATHS.DASHBOARD },
  { label: 'Product', icon: <ProductIcon />, path: PAGE_PATHS.PRODUCT },
  { label: 'Inventory', icon: <InventoryIcon />, path: PAGE_PATHS.INVENTORY },
]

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
  const navigate = useNavigate()
  const location = useLocation()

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
      <List sx={{ px: open ? 1 : 0.5, pt: 1, flex: 1 }}>
        {navItems.map((item) => {
          const active = location.pathname === item.path
          return (
            <ListItem key={item.label} disablePadding sx={{ mb: 0.5 }}>
              <Tooltip title={!open ? item.label : ''} placement="right">
                <ListItemButton
                  onClick={() => navigate(item.path)}
                  sx={{
                    borderRadius: 2,
                    justifyContent: open ? 'initial' : 'center',
                    px: open ? 2 : 1.5,
                    background: active
                      ? 'linear-gradient(135deg, rgba(102,126,234,0.15) 0%, rgba(118,75,162,0.15) 100%)'
                      : 'transparent',
                    borderLeft: active
                      ? '3px solid #667eea'
                      : '3px solid transparent',
                    '&:hover': {
                      background:
                        'linear-gradient(135deg, rgba(102,126,234,0.08) 0%, rgba(118,75,162,0.08) 100%)',
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: open ? 36 : 'unset',
                      color: active ? '#667eea' : 'text.secondary',
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  {open && (
                    <ListItemText
                      primary={item.label}
                      sx={{
                        fontWeight: active ? 600 : 400,
                        color: active ? '#667eea' : 'text.primary',
                        fontSize: '0.9rem',
                      }}
                    />
                  )}
                </ListItemButton>
              </Tooltip>
            </ListItem>
          )
        })}
      </List>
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
