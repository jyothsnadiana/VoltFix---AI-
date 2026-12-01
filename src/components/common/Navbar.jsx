import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Chip,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Badge,
  Popover,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  InputBase
} from '@mui/material';
import {
  Bolt as BoltIcon,
  Notifications as NotificationsIcon,
  Menu as MenuIcon,
  Search as SearchIcon,
  ExitToApp as LogoutIcon,
  AccountCircle as ProfileIcon,
  Settings as SettingsIcon,
  Warning as WarningIcon,
  CheckCircle as CheckIcon,
  Info as InfoIcon
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = ({ onMobileToggle }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Notification menu popover state
  const [notifAnchorEl, setNotifAnchorEl] = useState(null);
  // User profile menu state
  const [userAnchorEl, setUserAnchorEl] = useState(null);

  const handleNotifClick = (event) => {
    setNotifAnchorEl(event.currentTarget);
  };
  const handleNotifClose = () => {
    setNotifAnchorEl(null);
  };

  const handleUserClick = (event) => {
    setUserAnchorEl(event.currentTarget);
  };
  const handleUserClose = () => {
    setUserAnchorEl(null);
  };

  const notifications = [
    { id: 1, title: 'BMS Cell Balance Warning', desc: 'Cell 4 voltage delta exceeds 0.05V threshold.', type: 'warning', time: '10m ago' },
    { id: 2, title: 'AI Diagnostics Ready', desc: 'Gemini RAG scan completed for EV Scooter X1.', type: 'info', time: '30m ago' },
    { id: 3, title: 'System Firmware Updated', desc: 'VoltFix OS updated to v2.4.0 (Stable).', type: 'success', time: '2h ago' }
  ];

  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: 'rgba(11, 19, 43, 0.88)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(0, 255, 135, 0.18)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.6)',
        zIndex: (theme) => theme.zIndex.drawer + 1
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 1.5, md: 3 }, height: 65 }}>
        {/* Left Side: Mobile Menu Toggle + Brand Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={onMobileToggle}
            sx={{ display: { md: 'none' }, color: '#00FF87' }}
          >
            <MenuIcon />
          </IconButton>

          <Box
            onClick={() => navigate('/dashboard')}
            sx={{
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              gap: 1.5
            }}
          >
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: '12px',
                backgroundColor: 'rgba(0, 255, 135, 0.12)',
                border: '1.5px solid #00FF87',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#00FF87',
                boxShadow: '0 0 15px rgba(0, 255, 135, 0.25)'
              }}
            >
              <BoltIcon sx={{ fontSize: 26 }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: 0.5, color: '#FFFFFF', lineHeight: 1.1, fontSize: '1.2rem' }}>
                VoltFix <span style={{ color: '#00FF87' }}>AI</span>
              </Typography>
              <Typography variant="caption" sx={{ color: '#94A3B8', fontSize: '0.65rem', letterSpacing: 1.2, fontWeight: 600 }}>
                INTELLIGENT EV DIAGNOSTICS
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Center Search Bar */}
        <Box
          sx={{
            display: { xs: 'none', lg: 'flex' },
            alignItems: 'center',
            backgroundColor: 'rgba(17, 26, 46, 0.8)',
            border: '1px solid rgba(0, 255, 135, 0.2)',
            borderRadius: 3,
            px: 2,
            py: 0.5,
            width: 320
          }}
        >
          <SearchIcon sx={{ color: '#94A3B8', mr: 1, fontSize: 20 }} />
          <InputBase
            placeholder="Search error codes, parts, manuals..."
            sx={{ color: '#F8F9FA', fontSize: '0.88rem', flexGrow: 1 }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && e.target.value) {
                navigate(`/error-codes?q=${encodeURIComponent(e.target.value)}`);
              }
            }}
          />
        </Box>

        {/* Right Side: Status Badge, Notifications, User Avatar */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Chip
            icon={<CheckIcon style={{ color: '#00FF87', fontSize: 16 }} />}
            label="AI Node Active"
            size="small"
            sx={{
              backgroundColor: 'rgba(0, 255, 135, 0.08)',
              color: '#00FF87',
              border: '1px solid rgba(0, 255, 135, 0.3)',
              fontWeight: 600,
              fontSize: '0.75rem',
              display: { xs: 'none', sm: 'inline-flex' }
            }}
          />

          {/* Notifications Icon with Badge */}
          <IconButton
            onClick={handleNotifClick}
            sx={{
              color: '#94A3B8',
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              '&:hover': { color: '#00FF87', backgroundColor: 'rgba(0, 255, 135, 0.1)', borderColor: 'rgba(0, 255, 135, 0.3)' }
            }}
          >
            <Badge badgeContent={notifications.length} color="secondary">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          {/* Notification Popover */}
          <Popover
            open={Boolean(notifAnchorEl)}
            anchorEl={notifAnchorEl}
            onClose={handleNotifClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            PaperProps={{
              sx: {
                width: 340,
                backgroundColor: '#0B132B',
                border: '1px solid rgba(0, 255, 135, 0.2)',
                borderRadius: 3,
                boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
                p: 1
              }
            }}
          >
            <Box sx={{ p: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#F8F9FA' }}>
                System Notifications
              </Typography>
              <Chip label="3 New" size="small" color="secondary" sx={{ fontWeight: 700, height: 20, fontSize: '0.7rem' }} />
            </Box>
            <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />
            <List disablePadding>
              {notifications.map((item) => (
                <ListItem
                  key={item.id}
                  button
                  onClick={handleNotifClose}
                  sx={{
                    borderRadius: 2,
                    my: 0.5,
                    '&:hover': { backgroundColor: 'rgba(0, 255, 135, 0.06)' }
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    {item.type === 'warning' ? (
                      <WarningIcon sx={{ color: '#FFB800' }} />
                    ) : item.type === 'info' ? (
                      <InfoIcon sx={{ color: '#00E5FF' }} />
                    ) : (
                      <CheckIcon sx={{ color: '#00FF87' }} />
                    )}
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#F8F9FA', fontSize: '0.85rem' }}>
                          {item.title}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#94A3B8', fontSize: '0.7rem' }}>
                          {item.time}
                        </Typography>
                      </Box>
                    }
                    secondary={
                      <Typography variant="caption" sx={{ color: '#94A3B8', fontSize: '0.75rem', display: 'block', mt: 0.3 }}>
                        {item.desc}
                      </Typography>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Popover>

          {/* User Profile Menu */}
          {user ? (
            <Box>
              <IconButton onClick={handleUserClick} sx={{ p: 0.5 }}>
                <Avatar
                  sx={{
                    width: 38,
                    height: 38,
                    backgroundColor: '#1C2541',
                    border: '1.5px solid #00FF87',
                    color: '#00FF87',
                    fontSize: '1rem',
                    fontWeight: 700,
                    boxShadow: '0 0 10px rgba(0, 255, 135, 0.2)'
                  }}
                >
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </Avatar>
              </IconButton>
              <Menu
                anchorEl={userAnchorEl}
                open={Boolean(userAnchorEl)}
                onClose={handleUserClose}
                PaperProps={{
                  sx: {
                    width: 220,
                    backgroundColor: '#0B132B',
                    border: '1px solid rgba(0, 255, 135, 0.2)',
                    borderRadius: 2,
                    mt: 1.5,
                    boxShadow: '0 8px 32px rgba(0,0,0,0.6)'
                  }
                }}
              >
                <Box sx={{ px: 2, py: 1.5 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#F8F9FA' }}>
                    {user.name || 'Technician'}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#00FF87', textTransform: 'capitalize', fontWeight: 600 }}>
                    {user.role || 'Certified EV Tech'}
                  </Typography>
                </Box>
                <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />
                <MenuItem
                  onClick={() => {
                    handleUserClose();
                    navigate('/profile');
                  }}
                  sx={{ py: 1 }}
                >
                  <ProfileIcon sx={{ mr: 1.5, color: '#00E5FF', fontSize: 20 }} /> Profile Garage
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    handleUserClose();
                    navigate('/settings');
                  }}
                  sx={{ py: 1 }}
                >
                  <SettingsIcon sx={{ mr: 1.5, color: '#94A3B8', fontSize: 20 }} /> Settings & Preferences
                </MenuItem>
                <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />
                <MenuItem
                  onClick={() => {
                    handleUserClose();
                    logout();
                  }}
                  sx={{ py: 1, color: '#FF4D4D' }}
                >
                  <LogoutIcon sx={{ mr: 1.5, color: '#FF4D4D', fontSize: 20 }} /> Sign Out
                </MenuItem>
              </Menu>
            </Box>
          ) : (
            <Button
              variant="contained"
              color="secondary"
              size="small"
              onClick={() => navigate('/login')}
              sx={{ fontWeight: 700 }}
            >
              Sign In
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
