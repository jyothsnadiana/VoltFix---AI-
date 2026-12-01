import React, { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  LinearProgress,
  Stack,
  Avatar,
  Tab,
  Tabs,
  Paper
} from '@mui/material';
import {
  TwoWheeler as BikeIcon,
  BatteryChargingFull as BatteryIcon,
  Speed as SpeedIcon,
  Thermostat as TempIcon,
  Build as SensorsIcon,
  SystemUpdate as FirmwareIcon,
  CheckCircle as CheckIcon,
  Warning as WarningIcon,
  Bolt as BoltIcon,
  Refresh as RefreshIcon
} from '@mui/icons-material';

const BikeHealthPage = () => {
  const [activeTab, setActiveTab] = useState(0);

  const subsystems = [
    { name: 'Battery Management System (BMS)', status: 'Healthy', score: 96, color: '#00FF87' },
    { name: 'BLDC Powertrain & Inverter', status: 'Optimal', score: 94, color: '#00E5FF' },
    { name: 'Thermal Management & Cooling', status: 'Optimal', score: 98, color: '#00FF87' },
    { name: 'Regenerative Braking & ABS Sensors', status: 'Optimal', score: 92, color: '#00E5FF' },
    { name: 'Throttle & Ride Mode Controller', status: 'Attention', score: 85, color: '#FFB800' },
    { name: 'MCU Firmware & ECU Telemetry', status: 'Up to Date', score: 100, color: '#00FF87' }
  ];

  const cellVoltages = [
    { cell: 'Cell 1', volts: 3.71, status: 'Balanced' },
    { cell: 'Cell 2', volts: 3.70, status: 'Balanced' },
    { cell: 'Cell 3', volts: 3.71, status: 'Balanced' },
    { cell: 'Cell 4', volts: 3.66, status: 'Low Delta' },
    { cell: 'Cell 5', volts: 3.71, status: 'Balanced' },
    { cell: 'Cell 6', volts: 3.70, status: 'Balanced' },
    { cell: 'Cell 7', volts: 3.71, status: 'Balanced' },
    { cell: 'Cell 8', volts: 3.70, status: 'Balanced' }
  ];

  return (
    <Box sx={{ color: '#F8F9FA' }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#F8F9FA' }}>
            Full Vehicle Telemetry & Health Audit
          </Typography>
          <Typography variant="body2" sx={{ color: '#94A3B8', mt: 0.5 }}>
            Subsystem monitoring and live sensor readouts for Ather 450X Apex
          </Typography>
        </Box>
        <Stack direction="row" spacing={2}>
          <Chip label="Overall Health Score: 94 / 100" color="secondary" sx={{ fontWeight: 800, fontSize: '0.9rem', py: 2.2, px: 1.5 }} />
          <Button variant="contained" color="primary" startIcon={<RefreshIcon />}>
            Run Live Diagnostic Scan
          </Button>
        </Stack>
      </Box>

      {/* Subsystem Health Cards Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {subsystems.map((sub, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <Card sx={{ height: '100%', p: 1 }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, maxWidth: '70%' }}>
                    {sub.name}
                  </Typography>
                  <Chip
                    label={sub.status}
                    size="small"
                    sx={{
                      backgroundColor: `${sub.color}20`,
                      color: sub.color,
                      border: `1px solid ${sub.color}`,
                      fontWeight: 700
                    }}
                  />
                </Box>

                <Box sx={{ mb: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                    <Typography variant="caption" sx={{ color: '#94A3B8' }}>
                      Efficiency Index
                    </Typography>
                    <Typography variant="caption" sx={{ color: sub.color, fontWeight: 700 }}>
                      {sub.score}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={sub.score}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: 'rgba(255,255,255,0.08)',
                      '& .MuiLinearProgress-bar': { backgroundColor: sub.color }
                    }}
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Detailed Diagnostics Tabs Section */}
      <Paper sx={{ p: 3, backgroundColor: 'rgba(17, 26, 46, 0.85)', borderRadius: 4, border: '1px solid rgba(0, 255, 135, 0.15)' }}>
        <Tabs
          value={activeTab}
          onChange={(e, v) => setActiveTab(v)}
          sx={{
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            mb: 3,
            '& .MuiTab-root': { color: '#94A3B8', fontWeight: 600, '&.Mui-selected': { color: '#00FF87' } },
            '& .MuiTabs-indicator': { backgroundColor: '#00FF87' }
          }}
        >
          <Tab label="BMS Cell Delta Balances" />
          <Tab label="Powertrain & Phase Currents" />
          <Tab label="Thermal & ECU Logs" />
        </Tabs>

        {activeTab === 0 && (
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2, color: '#00FF87' }}>
              Individual Battery Cell Balances (Series 1-8)
            </Typography>
            <Grid container spacing={2}>
              {cellVoltages.map((c, idx) => (
                <Grid item xs={6} sm={3} key={idx}>
                  <Box sx={{ p: 2, borderRadius: 2, backgroundColor: 'rgba(11, 19, 43, 0.7)', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>{c.cell}</Typography>
                      <Chip label={c.status} size="small" sx={{ height: 18, fontSize: '0.65rem', backgroundColor: c.volts < 3.68 ? 'rgba(255,184,0,0.2)' : 'rgba(0,255,135,0.2)', color: c.volts < 3.68 ? '#FFB800' : '#00FF87' }} />
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: '#F8F9FA' }}>
                      {c.volts} <span style={{ fontSize: '0.8rem', color: '#94A3B8' }}>V</span>
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {activeTab === 1 && (
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2, color: '#00E5FF' }}>
              Inverter MOSFET Temperature & Current Outputs
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={4}>
                <Box sx={{ p: 2, borderRadius: 2, backgroundColor: 'rgba(11, 19, 43, 0.7)' }}>
                  <Typography variant="caption" sx={{ color: '#94A3B8' }}>Phase A Current</Typography>
                  <Typography variant="h4" sx={{ fontWeight: 800, color: '#00E5FF', my: 0.5 }}>42.1 A</Typography>
                  <Typography variant="caption" sx={{ color: '#00FF87' }}>Frequency: 1.2 kHz</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Box sx={{ p: 2, borderRadius: 2, backgroundColor: 'rgba(11, 19, 43, 0.7)' }}>
                  <Typography variant="caption" sx={{ color: '#94A3B8' }}>MOSFET Gate Temp</Typography>
                  <Typography variant="h4" sx={{ fontWeight: 800, color: '#FFB800', my: 0.5 }}>48.5 °C</Typography>
                  <Typography variant="caption" sx={{ color: '#00FF87' }}>Limit: 95.0 °C</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Box sx={{ p: 2, borderRadius: 2, backgroundColor: 'rgba(11, 19, 43, 0.7)' }}>
                  <Typography variant="caption" sx={{ color: '#94A3B8' }}>Torque Demand Delta</Typography>
                  <Typography variant="h4" sx={{ fontWeight: 800, color: '#00FF87', my: 0.5 }}>26.0 Nm</Typography>
                  <Typography variant="caption" sx={{ color: '#00FF87' }}>Linear response OK</Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>
        )}

        {activeTab === 2 && (
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2, color: '#F8F9FA' }}>
              ECU Firmware & CAN Bus Node Register
            </Typography>
            <Stack spacing={1.5}>
              <Box sx={{ p: 1.5, borderRadius: 2, backgroundColor: 'rgba(11, 19, 43, 0.7)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>Main Control Unit (MCU)</Typography>
                <Chip label="Firmware v2.4.0 (Stable)" color="secondary" size="small" />
              </Box>
              <Box sx={{ p: 1.5, borderRadius: 2, backgroundColor: 'rgba(11, 19, 43, 0.7)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>CAN Bus Baud Rate</Typography>
                <Typography variant="body2" sx={{ color: '#00E5FF', fontWeight: 700 }}>500 kbps (No CRC Errors)</Typography>
              </Box>
            </Stack>
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default BikeHealthPage;
