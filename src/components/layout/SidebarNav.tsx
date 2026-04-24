import {
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Skeleton,
  Tooltip,
} from '@mui/material'
import { useLocation, useNavigate } from 'react-router-dom'

interface NavItem {
  label: string
  icon: React.ReactNode
  path: string
}

interface SidebarNavProps {
  navItems: NavItem[]
  open: boolean
  isLoading: boolean
}

export default function SidebarNav({
  navItems,
  open,
  isLoading,
}: SidebarNavProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const urls = location.pathname.split('/')

  return (
    <List sx={{ px: open ? 1 : 0.5, pt: 1, flex: 1 }}>
      {isLoading
        ? Array.from({ length: navItems.length }).map((_, i) => (
            <ListItem key={i} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                sx={{
                  borderRadius: 2,
                  justifyContent: open ? 'initial' : 'center',
                  px: open ? 2 : 1.5,
                }}
              >
                <ListItemIcon sx={{ minWidth: open ? 36 : 'unset' }}>
                  <Skeleton variant="circular" width={24} height={24} />
                </ListItemIcon>
                {open && (
                  <Skeleton
                    variant="text"
                    width={100}
                    height={20}
                    sx={{ ml: 1 }}
                  />
                )}
              </ListItemButton>
            </ListItem>
          ))
        : navItems.map((item) => {
            const active = urls.includes(item.label.toLowerCase())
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
  )
}
