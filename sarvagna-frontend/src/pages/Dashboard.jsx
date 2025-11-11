import React, { useState } from 'react';
import MasterModule from '../components/master/MasterModule';
import RegistrationModule from '../components/registration/RegistrationModule';
import PrasangList from '../components/prasang/prasangList';
import AddPrasang from '../components/prasang/AddPrasang';
import GoshthiModule from '../components/goshthi/GoshthiModule';

import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  Divider,
  IconButton,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Menu,
  MenuItem,
  Badge,
  Button,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Home,
  AccountTree,
  PersonAdd,
  MeetingRoom,
  School,
  Groups,
  TrendingUp,
  Forum,
  PeopleAlt,
  Security,
  Assessment,
  Notifications,
  KeyboardArrowDown,
} from '@mui/icons-material';
import DashboardHome from '../components/dashboard/Home';

const drawerWidth = 260;

const menuItems = [
  { text: 'Home', icon: <Home />, component: 'home' },
  { text: 'Master', icon: <AccountTree />, component: 'master' },
  { text: 'Registration', icon: <PersonAdd />, component: 'registration' },
  { text: 'Room', icon: <MeetingRoom />, component: 'room' },
  { text: 'Exam', icon: <School />, component: 'exam' },
  { text: 'Goshthi', icon: <Groups />, component: 'goshthi' },
  { text: 'Follow Up', icon: <TrendingUp />, component: 'followup' },
  { text: 'Prasang', icon: <Forum />, component: 'prasang' },
  { text: 'My Batchmate', icon: <PeopleAlt />, component: 'batchmate' },
  { text: 'User Rights', icon: <Security />, component: 'userrights' },
  { text: 'Reports', icon: <Assessment />, component: 'reports' },
];

export default function Dashboard({ user, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState('Home');
  const [anchorEl, setAnchorEl] = useState(null);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleMenuClick = (menuText) => {
    setSelectedMenu(menuText);
    setMobileOpen(false);
  };

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleProfileMenuClose();
    if (onLogout) {
      onLogout();
    }
  };

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Logo/Brand */}
      <Box
        sx={{
          p: 2.5,
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: '8px',
            bgcolor: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '1.2rem',
          }}
        >
          YTK
        </Box>
        <Typography variant="h6" fontWeight={600} color="primary">
          YTK Sarvagna
        </Typography>
      </Box>

      {/* Navigation Menu */}
      <List sx={{ flex: 1, px: 1, py: 2 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              selected={selectedMenu === item.text}
              onClick={() => handleMenuClick(item.text)}
              sx={{
                borderRadius: 2,
                '&.Mui-selected': {
                  bgcolor: 'primary.main',
                  color: 'white',
                  '&:hover': {
                    bgcolor: 'primary.dark',
                  },
                  '& .MuiListItemIcon-root': {
                    color: 'white',
                  },
                },
                '&:hover': {
                  bgcolor: 'action.hover',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 40,
                  color: selectedMenu === item.text ? 'white' : 'text.secondary',
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontSize: '0.95rem',
                  fontWeight: selectedMenu === item.text ? 600 : 500,
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f5f7fa' }}>
      {/* App Bar */}
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          bgcolor: 'white',
          color: 'text.primary',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          <Box sx={{ flexGrow: 1 }} />

          {/* Notifications */}
          <IconButton color="inherit" sx={{ mr: 1 }}>
            <Badge badgeContent={4} color="error">
              <Notifications />
            </Badge>
          </IconButton>

          {/* User Profile */}
          <Button
            onClick={handleProfileMenuOpen}
            sx={{
              textTransform: 'none',
              color: 'text.primary',
              gap: 1,
            }}
          >
            <Avatar
              sx={{ width: 36, height: 36, bgcolor: 'primary.main' }}
            >
              {user?.name?.charAt(0) || 'H'}
            </Avatar>
            <Box sx={{ display: { xs: 'none', md: 'block' }, textAlign: 'left' }}>
              <Typography variant="body2" fontWeight={600}>
                {user?.name || 'User'}
              </Typography>
            </Box>
            <KeyboardArrowDown />
          </Button>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleProfileMenuClose}
          >
            <MenuItem onClick={handleProfileMenuClose}>Profile</MenuItem>
            <MenuItem onClick={handleProfileMenuClose}>Settings</MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout}>Logout</MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Sidebar Drawer */}
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        {/* Mobile drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>

        {/* Desktop drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              borderRight: '1px solid',
              borderColor: 'divider',
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          mt: 8,
        }}
      >
        {/* Render different components based on selected menu */}
        {selectedMenu === 'Home' && <DashboardHome />}
        {selectedMenu === 'Master' && <MasterModule />}
        {selectedMenu === 'Registration' && <RegistrationModule />}
        {selectedMenu === 'Goshthi' && <GoshthiModule />}
        {selectedMenu === 'Prasang' && <PrasangList onAdd={() => setSelectedMenu('PrasangAdd')} />}
        {selectedMenu === 'PrasangAdd' && (
          <AddPrasang
            onCancel={() => setSelectedMenu('Prasang')}
            onSaved={() => setSelectedMenu('Prasang')}
          />
        )}
        {/* Add other components as you build them */}
      </Box>
    </Box>
  );
}
