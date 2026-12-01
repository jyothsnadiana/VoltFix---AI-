import React from 'react';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  Chip
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Home as HomeIcon,
  LockOpen as LoginIcon,
  PersonAdd as RegisterIcon,
  TwoWheeler as BikeHealthIcon,
  AutoAwesome as AiTroubleshootIcon,
  MenuBook as ManualsIcon,
  BatteryChargingFull as BatteryHealthIcon,
  FindInPage as ErrorCodesIcon,
  Build as PartFinderIcon,
  ReceiptLong as ServiceQuoteIcon,
  AccountCircle as ProfileIcon,
  Settings as SettingsIcon
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const Sidebar = ({ onItemClick }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuGroups = [
    {
      title: 'OVERVIEW & ACCESS',
      items: [
        { label: 'Landing Page', path: '/landing', icon: <HomeIcon /> },
        { label: 'Login', path: '/login', icon: <LoginIcon /> },
        { label: 'Register', path: '/register', icon: <RegisterIcon /> },
        { label: 'Dashboard', path: '/dashboard', icon: <DashboardIcon />, badge: 'Live' },
        { label: 'My Bikes', path: '/my-bikes', icon: <BikeHealthIcon />, badge: 'Garage' }
      ]
    },
    {
      title: 'DIAGNOSTICS & TELEMETRY',
      items: [
        { label: 'Bike Health', path: '/bike-health', icon: <BikeHealthIcon /> },
        { label: 'AI Troubleshooting', path: '/troubleshoot', icon: <AiTroubleshootIcon />, badge: 'Gemini' },
        { label: 'Battery Health', path: '/battery-health', icon: <BatteryHealthIcon /> },
        { label: 'Manual Library', path: '/manuals', icon: <ManualsIcon /> },
        { label: 'Error Code Search', path: '/error-codes', icon: <ErrorCodesIcon /> }
      ]
    },
    {
      title: 'WORKSHOP & SERVICES',
      items: [
        { label: 'Part Finder', path: '/part-finder', icon: <PartFinderIcon /> },
        { label: 'Service Quote Gen', path: '/quote-generator', icon: <ServiceQuoteIcon /> }
      ]
    },
    {
      title: 'USER & SYSTEM',
      items: [
        { label: 'Garage Profile', path: '/profile', icon: <ProfileIcon /> },
        { label: 'Settings', path: '/settings', icon: <SettingsIcon /> }
      ]
    }
  ];

  const handleNav = (path) => {
    navigate(path);
    if (onItemClick) onItemClick();
  };

  return (
    <Box
      sx={{
        width: 270,
        height: 'calc(100vh - 65px)',
        position: 'sticky',
        top: 65,
        backgroundColor: 'rgba(11, 19, 43, 0.75)',
        borderRight: '1px solid rgba(0, 255, 135, 0.15)',
        backdropFilter: 'blur(12px)',
        py: 2.5,
        px: 1.5,
        overflowY: 'auto',
        '&::-webkit-scrollbar': { width: '4px' },
        '&::-webkit-scrollbar-thumb': { backgroundColor: 'rgba(0,255,135,0.2)', borderRadius: '4px' }
      }}
    >
      {menuGroups.map((group, groupIdx) => (
        <Box key={groupIdx} sx={{ mb: 2.5 }}>
          <Typography
            variant="caption"
            sx={{
              color: '#94A3B8',
              fontWeight: 700,
              letterSpacing: 1.2,
              px: 1.5,
              display: 'block',
              mb: 1,
              fontSize: '0.68rem'
            }}
          >
            {group.title}
          </Typography>
          <List disablePadding>
            {group.items.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <ListItem key={item.path} disablePadding sx={{ mb: 0.6 }}>
                  <ListItemButton
                    onClick={() => handleNav(item.path)}
                    sx={{
                      borderRadius: 2.5,
                      py: 1,
                      px: 1.5,
                      backgroundColor: isActive ? 'rgba(0, 255, 135, 0.12)' : 'transparent',
                      border: isActive ? '1px solid rgba(0, 255, 135, 0.35)' : '1px solid transparent',
                      color: isActive ? '#00FF87' : '#94A3B8',
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        backgroundColor: 'rgba(0, 255, 135, 0.08)',
                        color: '#00FF87',
                        transform: 'translateX(3px)'
                      }
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        color: isActive ? '#00FF87' : 'inherit',
                        minWidth: 34,
                        '& svg': { fontSize: 20 }
                      }}
                    >
                      {item.icon}
                    </ListItemIcon>
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{
                        fontSize: '0.88rem',
                        fontWeight: isActive ? 700 : 500
                      }}
                    />
                    {item.badge && (
                      <Chip
                        label={item.badge}
                        size="small"
                        sx={{
                          height: 18,
                          fontSize: '0.65rem',
                          fontWeight: 700,
                          backgroundColor: isActive ? '#00FF87' : 'rgba(0, 229, 255, 0.15)',
                          color: isActive ? '#060A17' : '#00E5FF',
                          border: '1px solid rgba(0, 229, 255, 0.3)'
                        }}
                      />
                    )}
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
          {groupIdx < menuGroups.length - 1 && <Divider sx={{ my: 1.5, borderColor: 'rgba(255,255,255,0.06)' }} />}
        </Box>
      ))}
    </Box>
  );
};

export default Sidebar;
