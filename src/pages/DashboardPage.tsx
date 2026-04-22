import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material'
import {
  Analytics,
  Notifications,
  People,
  Settings,
  ShoppingCart,
  TrendingUp,
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Logout,
  AttachMoney,
  BarChart,
} from '@mui/icons-material'

const DRAWER_WIDTH = 240

const navItems = [
  { label: 'Dashboard', icon: <DashboardIcon /> },
  { label: 'Analytics', icon: <Analytics /> },
  { label: 'Users', icon: <People /> },
  { label: 'Orders', icon: <ShoppingCart /> },
  { label: 'Reports', icon: <BarChart /> },
  { label: 'Settings', icon: <Settings /> },
]

const stats = [
  {
    label: 'Total Revenue',
    value: '$84,512',
    change: '+12.5%',
    positive: true,
    icon: <AttachMoney sx={{ fontSize: 32 }} />,
    color: '#667eea',
  },
  {
    label: 'Active Users',
    value: '12,874',
    change: '+8.2%',
    positive: true,
    icon: <People sx={{ fontSize: 32 }} />,
    color: '#43e97b',
  },
  {
    label: 'New Orders',
    value: '3,241',
    change: '-2.4%',
    positive: false,
    icon: <ShoppingCart sx={{ fontSize: 32 }} />,
    color: '#f093fb',
  },
  {
    label: 'Growth Rate',
    value: '24.8%',
    change: '+4.1%',
    positive: true,
    icon: <TrendingUp sx={{ fontSize: 32 }} />,
    color: '#4facfe',
  },
]

const recentActivity = [
  {
    user: 'Alice Johnson',
    action: 'Placed a new order',
    time: '2 min ago',
    avatar: 'A',
  },
  {
    user: 'Bob Smith',
    action: 'Updated profile settings',
    time: '15 min ago',
    avatar: 'B',
  },
  {
    user: 'Carol White',
    action: 'Submitted a support ticket',
    time: '1 hr ago',
    avatar: 'C',
  },
  {
    user: 'David Lee',
    action: 'Completed onboarding',
    time: '3 hr ago',
    avatar: 'D',
  },
  {
    user: 'Eva Green',
    action: 'Upgraded to Pro plan',
    time: '5 hr ago',
    avatar: 'E',
  },
]

export default function DashboardPage() {
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeNav, setActiveNav] = useState('Dashboard')
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

  const handleLogout = () => {
    navigate('/login')
  }

  const drawer = (
    <Box>
      <Toolbar>
        <Stack direction="row" alignItems="center" spacing={1}>
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: 1.5,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <DashboardIcon sx={{ color: 'white', fontSize: 18 }} />
          </Box>
          <Typography variant="h6" fontWeight={700} color="primary">
            Oprekan
          </Typography>
        </Stack>
      </Toolbar>
      <Divider />
      <List sx={{ px: 1, pt: 1 }}>
        {navItems.map((item) => (
          <ListItem key={item.label} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              selected={activeNav === item.label}
              onClick={() => setActiveNav(item.label)}
              sx={{
                borderRadius: 2,
                '&.Mui-selected': {
                  background:
                    'linear-gradient(135deg, #667eea22 0%, #764ba222 100%)',
                  color: 'primary.main',
                  '& .MuiListItemIcon-root': { color: 'primary.main' },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>{item.icon}</ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontWeight: activeNav === item.label ? 600 : 400,
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  )

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'grey.50' }}>
      {/* Sidebar */}
      <Box
        component="nav"
        sx={{ width: { md: DRAWER_WIDTH }, flexShrink: { md: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { width: DRAWER_WIDTH },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': {
              width: DRAWER_WIDTH,
              boxSizing: 'border-box',
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main content */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Topbar */}
        <AppBar
          position="sticky"
          color="inherit"
          elevation={0}
          sx={{
            borderBottom: 1,
            borderColor: 'divider',
            bgcolor: 'background.paper',
          }}
        >
          <Toolbar>
            <IconButton
              edge="start"
              onClick={() => setMobileOpen(true)}
              sx={{ mr: 2, display: { md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" fontWeight={600} sx={{ flex: 1 }}>
              {activeNav}
            </Typography>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Tooltip title="Notifications">
                <IconButton>
                  <Badge badgeContent={4} color="error">
                    <Notifications />
                  </Badge>
                </IconButton>
              </Tooltip>
              <Tooltip title="Account">
                <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
                  <Avatar
                    sx={{
                      width: 34,
                      height: 34,
                      background:
                        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      fontSize: 14,
                      fontWeight: 700,
                    }}
                  >
                    SS
                  </Avatar>
                </IconButton>
              </Tooltip>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              >
                <MenuItem disabled>
                  <Stack>
                    <Typography variant="subtitle2" fontWeight={600}>
                      Super Saiyan
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      admin@oprekan.com
                    </Typography>
                  </Stack>
                </MenuItem>
                <Divider />
                <MenuItem onClick={() => setAnchorEl(null)}>
                  <ListItemIcon>
                    <Settings fontSize="small" />
                  </ListItemIcon>
                  Settings
                </MenuItem>
                <MenuItem onClick={handleLogout}>
                  <ListItemIcon>
                    <Logout fontSize="small" />
                  </ListItemIcon>
                  Logout
                </MenuItem>
              </Menu>
            </Stack>
          </Toolbar>
        </AppBar>

        {/* Page body */}
        <Box component="main" sx={{ flex: 1, p: 3, overflow: 'auto' }}>
          {/* Stats cards */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: '1fr 1fr',
                lg: 'repeat(4, 1fr)',
              },
              gap: 2.5,
              mb: 3,
            }}
          >
            {stats.map((stat) => (
              <Card
                key={stat.label}
                elevation={0}
                sx={{ border: 1, borderColor: 'divider', borderRadius: 3 }}
              >
                <CardContent>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="flex-start"
                  >
                    <Box>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        gutterBottom
                      >
                        {stat.label}
                      </Typography>
                      <Typography variant="h5" fontWeight={700}>
                        {stat.value}
                      </Typography>
                      <Chip
                        label={stat.change}
                        size="small"
                        color={stat.positive ? 'success' : 'error'}
                        variant="outlined"
                        sx={{ mt: 1, fontWeight: 600, fontSize: '0.7rem' }}
                      />
                    </Box>
                    <Box
                      sx={{
                        width: 54,
                        height: 54,
                        borderRadius: 2.5,
                        background: `${stat.color}22`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: stat.color,
                      }}
                    >
                      {stat.icon}
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Box>

          {/* Recent activity */}
          <Card
            elevation={0}
            sx={{ border: 1, borderColor: 'divider', borderRadius: 3 }}
          >
            <CardContent>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
              >
                <Typography variant="h6" fontWeight={600}>
                  Recent Activity
                </Typography>
                <Chip label="Live" color="success" size="small" />
              </Stack>
              <List disablePadding>
                {recentActivity.map((item, idx) => (
                  <Box key={item.user}>
                    <ListItem disablePadding sx={{ py: 1.2 }}>
                      <ListItemIcon sx={{ minWidth: 48 }}>
                        <Avatar
                          sx={{
                            width: 36,
                            height: 36,
                            background:
                              'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            fontSize: 14,
                            fontWeight: 700,
                          }}
                        >
                          {item.avatar}
                        </Avatar>
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Typography variant="body2" fontWeight={600}>
                            {item.user}
                          </Typography>
                        }
                        secondary={item.action}
                      />
                      <Typography variant="caption" color="text.secondary">
                        {item.time}
                      </Typography>
                    </ListItem>
                    {idx < recentActivity.length - 1 && <Divider />}
                  </Box>
                ))}
              </List>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  )
}
