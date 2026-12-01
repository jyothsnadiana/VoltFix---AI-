import React, { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  Chip,
  Button,
  TextField,
  Divider,
  Stack,
  Paper
} from '@mui/material';
import {
  AccountCircle as ProfileIcon,
  TwoWheeler as BikeIcon,
  VerifiedUser as BadgeIcon,
  Build as TechIcon,
  Bolt as BoltIcon,
  Edit as EditIcon,
  Save as SaveIcon
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);

  const [garageInfo, setGarageInfo] = useState({
    name: user?.name || 'Alex Rivera',
    role: user?.role || 'Master EV Diagnostic Technician',
    email: user?.email || 'tech@voltfix.ai',
    vin: 'EV-9482-AT450X-2026',
    model: 'Ather 450X Apex Edition',
    batteryCap: '3.7 kWh Li-ion NCM',
    motorPower: '6.0 kW BLDC Mid-Drive',
    certifications: ['Ather Certified EV Specialist', 'High Voltage Safety Level 3', 'CAN Bus RAG Diagnostics']
  });

  return (
    <Box sx={{ color: '#F8F9FA' }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#F8F9FA', mb: 0.5 }}>
          Technician & Garage Vehicle Profile
        </Typography>
        <Typography variant="body1" sx={{ color: '#94A3B8' }}>
          Manage your account credentials, certified EV badges, and garage vehicle parameters.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Left Profile Card */}
        <Grid item xs={12} md={4}>
          <Card sx={{ textAlign: 'center', p: 3 }}>
            <Avatar
              sx={{
                width: 96,
                height: 96,
                mx: 'auto',
                mb: 2,
                backgroundColor: '#1C2541',
                border: '3px solid #00FF87',
                color: '#00FF87',
                fontSize: '2.5rem',
                fontWeight: 800,
                boxShadow: '0 0 20px rgba(0, 255, 135, 0.3)'
              }}
            >
              {garageInfo.name.charAt(0)}
            </Avatar>

            <Typography variant="h5" sx={{ fontWeight: 800 }}>
              {garageInfo.name}
            </Typography>
            <Typography variant="subtitle2" sx={{ color: '#00FF87', mb: 2 }}>
              {garageInfo.role}
            </Typography>

            <Chip
              icon={<BadgeIcon style={{ color: '#00FF87' }} />}
              label="Level 3 Certified Tech"
              color="secondary"
              sx={{ fontWeight: 700, mb: 3 }}
            />

            <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.1)' }} />

            <Stack spacing={1} sx={{ textAlign: 'left' }}>
              <Typography variant="caption" sx={{ color: '#94A3B8' }}>EMAIL</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>{garageInfo.email}</Typography>
              <Typography variant="caption" sx={{ color: '#94A3B8', mt: 1 }}>PRIMARY VEHICLE</Typography>
              <Typography variant="body2" sx={{ color: '#00E5FF', fontWeight: 600 }}>{garageInfo.model}</Typography>
            </Stack>

            <Button
              fullWidth
              variant="outlined"
              color="secondary"
              startIcon={editing ? <SaveIcon /> : <EditIcon />}
              onClick={() => setEditing(!editing)}
              sx={{ mt: 3 }}
            >
              {editing ? 'Save Profile Details' : 'Edit Profile'}
            </Button>
          </Card>
        </Grid>

        {/* Right Vehicle Garage Specifications Column */}
        <Grid item xs={12} md={8}>
          <Card sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2.5, color: '#00FF87', display: 'flex', alignItems: 'center', gap: 1 }}>
              <BikeIcon /> Primary Vehicle Telemetry Profile
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  disabled={!editing}
                  label="Vehicle VIN"
                  value={garageInfo.vin}
                  onChange={(e) => setGarageInfo({ ...garageInfo, vin: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  disabled={!editing}
                  label="Vehicle Model"
                  value={garageInfo.model}
                  onChange={(e) => setGarageInfo({ ...garageInfo, model: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  disabled={!editing}
                  label="Battery Pack Capacity"
                  value={garageInfo.batteryCap}
                  onChange={(e) => setGarageInfo({ ...garageInfo, batteryCap: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  disabled={!editing}
                  label="Motor Rating (kW)"
                  value={garageInfo.motorPower}
                  onChange={(e) => setGarageInfo({ ...garageInfo, motorPower: e.target.value })}
                />
              </Grid>
            </Grid>
          </Card>

          {/* Certifications Card */}
          <Paper sx={{ p: 3, backgroundColor: 'rgba(17, 26, 46, 0.85)', borderRadius: 3, border: '1px solid rgba(0,229,255,0.2)' }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: '#00E5FF' }}>
              Verified EV Technician Certifications
            </Typography>
            <Stack direction="row" spacing={1.5} flexWrap="wrap" gap={1}>
              {garageInfo.certifications.map((cert, idx) => (
                <Chip
                  key={idx}
                  icon={<BoltIcon style={{ color: '#00FF87' }} />}
                  label={cert}
                  sx={{
                    backgroundColor: 'rgba(0, 255, 135, 0.1)',
                    color: '#F8F9FA',
                    border: '1px solid rgba(0, 255, 135, 0.3)',
                    fontWeight: 600,
                    py: 2
                  }}
                />
              ))}
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ProfilePage;
