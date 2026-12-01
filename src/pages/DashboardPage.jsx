import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Stack,
  IconButton,
  Tooltip,
  Paper,
  Alert,
  AlertTitle
} from '@mui/material';
import {
  TwoWheeler as BikeIcon,
  BatteryChargingFull as BatteryIcon,
  Speed as MotorIcon,
  Autorenew as CycleIcon,
  Navigation as MileageIcon,
  Assessment as DiagIcon,
  Build as RepairIcon,
  Bolt as BoltIcon,
  ArrowForward as ArrowIcon,
  Refresh as RefreshIcon,
  TrendingUp as TrendingUpIcon,
  CheckCircle as CheckIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  CalendarMonth as CalendarIcon,
  Chat as ChatIcon,
  Search as SearchIcon,
  ReceiptLong as QuoteIcon,
  Psychology as AiIcon,
  FlashOn as FastChargeIcon,
  Add as AddIcon
} from '@mui/icons-material';
import { fetchBikes } from '../api/bikeApi';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  BarChart,
  Bar,
  Legend,
  CartesianGrid
} from 'recharts';
import { useNavigate } from 'react-router-dom';

const DashboardPage = () => {
  const navigate = useNavigate();
  const [userBikes, setUserBikes] = useState([]);

  useEffect(() => {
    const loadGarageBikes = async () => {
      try {
        const res = await fetchBikes();
        if (res && res.data && res.data.length > 0) {
          setUserBikes(res.data);
        } else {
          setUserBikes([
            {
              _id: 'dash-b1',
              brand: 'Ather Energy',
              model: '450X Apex',
              year: 2024,
              batteryCapacity: 51.8,
              voltage: 48,
              motorType: 'BLDC Mid-Drive PMSM',
              mileage: 14820,
              vinNumber: 'EV-ATH-984210'
            },
            {
              _id: 'dash-b2',
              brand: 'Revolt Motors',
              model: 'RV400 Premium',
              year: 2023,
              batteryCapacity: 45.0,
              voltage: 72,
              motorType: 'Mid-Drive Belt Transmission',
              mileage: 22400,
              vinNumber: 'EV-RVT-774912'
            }
          ]);
        }
      } catch {
        setUserBikes([
          {
            _id: 'dash-b1',
            brand: 'Ather Energy',
            model: '450X Apex',
            year: 2024,
            batteryCapacity: 51.8,
            voltage: 48,
            motorType: 'BLDC Mid-Drive PMSM',
            mileage: 14820,
            vinNumber: 'EV-ATH-984210'
          }
        ]);
      }
    };
    loadGarageBikes();
  }, []);

  // 1. Chart Data: Battery Health SOH Trend over 12 months
  const batteryHealthData = [
    { month: 'Jan', soh: 100, temp: 24 },
    { month: 'Feb', soh: 99, temp: 25 },
    { month: 'Mar', soh: 99, temp: 26 },
    { month: 'Apr', soh: 98, temp: 27 },
    { month: 'May', soh: 97, temp: 29 },
    { month: 'Jun', soh: 96, temp: 31 },
    { month: 'Jul', soh: 96, temp: 32 }
  ];

  // 2. Chart Data: Charge Cycle Graph (Standard AC vs Fast DC)
  const chargeCycleData = [
    { month: 'Feb', standardAC: 28, fastDC: 12 },
    { month: 'Mar', standardAC: 32, fastDC: 15 },
    { month: 'Apr', standardAC: 30, fastDC: 18 },
    { month: 'May', standardAC: 35, fastDC: 22 },
    { month: 'Jun', standardAC: 40, fastDC: 20 },
    { month: 'Jul', standardAC: 38, fastDC: 24 }
  ];

  // 3. Chart Data: Mileage & Regenerative Energy Chart
  const mileageData = [
    { month: 'Feb', distanceKm: 1850, regenKwh: 42 },
    { month: 'Mar', distanceKm: 2100, regenKwh: 48 },
    { month: 'Apr', distanceKm: 1950, regenKwh: 45 },
    { month: 'May', distanceKm: 2400, regenKwh: 56 },
    { month: 'Jun', distanceKm: 2650, regenKwh: 62 },
    { month: 'Jul', distanceKm: 2820, regenKwh: 68 }
  ];

  // 4. Data: Recent Repairs History
  const recentRepairs = [
    { id: 'REP-402', service: 'BMS Balancing & Firmware Flash', tech: 'Alex Rivera', cost: '$120', date: '21 Jul 2026', status: 'Completed' },
    { id: 'REP-398', service: 'Hub Motor Phase Wire Harness', tech: 'Marcus Vance', cost: '$85', date: '15 Jul 2026', status: 'Completed' },
    { id: 'REP-385', service: 'Regen Brake Sensor Replacement', tech: 'Alex Rivera', cost: '$45', date: '02 Jul 2026', status: 'Completed' }
  ];

  // 5. Data: Recent AI Chats (RAG Diagnostics)
  const recentAiChats = [
    { id: 'CHAT-981', query: 'Battery shuts down when accelerating on steep incline', result: 'BMS thermal trip / cell voltage delta', date: '22 Jul 2026, 14:20' },
    { id: 'CHAT-975', query: 'DTC Code E503 communication timeout', result: 'Harness connector pin corrosion', date: '20 Jul 2026, 10:15' },
    { id: 'CHAT-968', query: '48V battery capacity degradation calculation', result: 'SOH 96% / 2.8 Years remaining', date: '18 Jul 2026, 16:45' }
  ];

  // 6. Quick Action Items
  const quickActions = [
    { label: 'AI Troubleshooting', icon: <AiIcon />, path: '/troubleshoot', color: '#00E5FF' },
    { label: 'Battery Predictor', icon: <BatteryIcon />, path: '/battery-health', color: '#00FF87' },
    { label: 'Error Interpreter', icon: <SearchIcon />, path: '/error-codes', color: '#FFB800' },
    { label: 'Part Finder', icon: <RepairIcon />, path: '/part-finder', color: '#FF4D4D' },
    { label: 'Smart Quote', icon: <QuoteIcon />, path: '/quote-generator', color: '#B388FF' }
  ];

  return (
    <Box sx={{ color: '#F8F9FA', pb: 6 }}>
      {/* Header Banner */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#F8F9FA' }}>
            VoltFix AI Analytics Dashboard
          </Typography>
          <Typography variant="body2" sx={{ color: '#94A3B8', mt: 0.5 }}>
            Real-time CAN bus telemetry, battery electrochemistry curves, repair logs, and AI diagnostics for <strong style={{ color: '#00FF87' }}>VoltFix Alpha (VIN: EV-9482)</strong>
          </Typography>
        </Box>
        <Stack direction="row" spacing={1.5}>
          <Tooltip title="Refresh Telemetry Stream">
            <IconButton sx={{ backgroundColor: 'rgba(0, 255, 135, 0.1)', color: '#00FF87', border: '1px solid rgba(0,255,135,0.3)' }}>
              <RefreshIcon />
            </IconButton>
          </Tooltip>
          <Button
            variant="contained"
            color="secondary"
            startIcon={<BoltIcon />}
            onClick={() => navigate('/troubleshoot')}
            sx={{ fontWeight: 800 }}
          >
            Launch AI Diagnosis
          </Button>
        </Stack>
      </Box>

      {/* 7. QUICK ACTION CARDS */}
      <Grid container spacing={2} sx={{ mb: 3.5 }}>
        {quickActions.map((act, index) => (
          <Grid item xs={6} sm={4} md={2.4} key={index}>
            <Card
              onClick={() => navigate(act.path)}
              sx={{
                p: 1,
                cursor: 'pointer',
                backgroundColor: 'rgba(15, 23, 42, 0.85)',
                border: `1px solid ${act.color}40`,
                borderRadius: 3,
                transition: 'all 0.2s ease',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  borderColor: act.color,
                  boxShadow: `0 4px 20px ${act.color}30`
                }
              }}
            >
              <CardContent sx={{ p: '12px !important', textAlign: 'center' }}>
                <Avatar sx={{ backgroundColor: `${act.color}20`, color: act.color, margin: '0 auto 8px auto', border: `1px solid ${act.color}` }}>
                  {act.icon}
                </Avatar>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#F8F9FA', fontSize: '0.85rem' }}>
                  {act.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* 6. UPCOMING SERVICE REMINDER ALERT CARD */}
      <Paper
        sx={{
          p: 2.5,
          mb: 4,
          backgroundColor: 'rgba(255, 184, 0, 0.12)',
          border: '1px solid rgba(255, 184, 0, 0.35)',
          borderRadius: 3,
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 2
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{ backgroundColor: '#FFB800', color: '#060A17', width: 44, height: 44 }}>
            <CalendarIcon />
          </Avatar>
          <Box>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#FFB800' }}>
                UPCOMING SERVICE REMINDER
              </Typography>
              <Chip label="Due in 4 Days (July 27, 2026)" size="small" sx={{ backgroundColor: '#FFB800', color: '#060A17', fontWeight: 800 }} />
            </Stack>
            <Typography variant="body2" sx={{ color: '#FFE082', mt: 0.3 }}>
              Routine 15,000 KM CAN Bus Diagnostic Inspection & 14S BMS Active Cell Balancing • Assigned Tech: <strong>Alex Rivera</strong>
            </Typography>
          </Box>
        </Box>

        <Stack direction="row" spacing={1.5}>
          <Button
            variant="contained"
            size="small"
            onClick={() => navigate('/quote-generator')}
            sx={{ backgroundColor: '#FFB800', color: '#060A17', fontWeight: 800, '&:hover': { backgroundColor: '#FFA000' } }}
          >
            Schedule Service Appointment
          </Button>
        </Stack>
      </Paper>

      {/* MY BIKES SECTION */}
      <Card sx={{ p: 2.5, mb: 4, backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(0, 255, 135, 0.3)', borderRadius: 3.5 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5, flexWrap: 'wrap', gap: 1.5 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar sx={{ backgroundColor: 'rgba(0, 255, 135, 0.15)', color: '#00FF87', border: '1px solid #00FF87' }}>
              <BikeIcon />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#F8F9FA' }}>
                My Bikes & Garage Fleet
              </Typography>
              <Typography variant="caption" sx={{ color: '#94A3B8' }}>
                Registered EV vehicles and active battery platform status ({userBikes.length} active bikes)
              </Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={1.5}>
            <Button
              variant="outlined"
              size="small"
              startIcon={<AddIcon />}
              onClick={() => navigate('/my-bikes')}
              sx={{ borderColor: 'rgba(0, 255, 135, 0.4)', color: '#00FF87', fontWeight: 700, '&:hover': { borderColor: '#00FF87', backgroundColor: 'rgba(0, 255, 135, 0.1)' } }}
            >
              Add Bike
            </Button>
            <Button
              variant="contained"
              color="primary"
              size="small"
              endIcon={<ArrowIcon />}
              onClick={() => navigate('/my-bikes')}
              sx={{ fontWeight: 800 }}
            >
              Manage My Bikes
            </Button>
          </Stack>
        </Box>

        <Grid container spacing={2}>
          {userBikes.slice(0, 3).map((bike) => (
            <Grid item xs={12} sm={6} md={4} key={bike._id}>
              <Box
                sx={{
                  p: 2,
                  borderRadius: 3,
                  backgroundColor: 'rgba(11, 19, 43, 0.75)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    borderColor: '#00FF87',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#F8F9FA' }}>
                    {bike.brand} {bike.model}
                  </Typography>
                  <Chip label={bike.year || '2024'} size="small" sx={{ backgroundColor: 'rgba(0, 229, 255, 0.15)', color: '#00E5FF', fontWeight: 800, height: 20 }} />
                </Box>

                <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 1.5 }}>
                  VIN: <strong style={{ color: '#CBD5E1' }}>{bike.vinNumber || 'N/A'}</strong>
                </Typography>

                <Grid container spacing={1}>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: '#94A3B8' }}>Voltage</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 800, color: '#FFB800' }}>{bike.voltage} V</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: '#94A3B8' }}>Battery Cap</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 800, color: '#00FF87' }}>{bike.batteryCapacity} Ah</Typography>
                  </Grid>
                  <Grid item xs={6} sx={{ mt: 0.5 }}>
                    <Typography variant="caption" sx={{ color: '#94A3B8' }}>Motor Type</Typography>
                    <Typography variant="caption" sx={{ display: 'block', fontWeight: 700, color: '#00E5FF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {bike.motorType || 'BLDC'}
                    </Typography>
                  </Grid>
                  <Grid item xs={6} sx={{ mt: 0.5 }}>
                    <Typography variant="caption" sx={{ color: '#94A3B8' }}>Mileage</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 800, color: '#B388FF' }}>{Number(bike.mileage || 0).toLocaleString()} KM</Typography>
                  </Grid>
                </Grid>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Card>

      {/* THREE MAIN ANALYTICS CHARTS GRID */}
      <Grid container spacing={3.5} sx={{ mb: 4 }}>
        {/* CHART 1: BATTERY HEALTH CHART */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ p: 1, height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(0, 255, 135, 0.2)' }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#F8F9FA' }}>
                  Battery Health (SOH)
                </Typography>
                <Chip label="96% Health" color="success" size="small" sx={{ fontWeight: 800 }} />
              </Box>
              <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 2 }}>
                12-Month SOH degradation curve & operating thermal temperature (°C).
              </Typography>

              <Box sx={{ height: 220, width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={batteryHealthData}>
                    <defs>
                      <linearGradient id="sohGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00FF87" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#00FF87" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="month" stroke="#94A3B8" fontSize={11} />
                    <YAxis domain={[90, 100]} stroke="#94A3B8" fontSize={11} />
                    <RechartsTooltip contentStyle={{ backgroundColor: '#0B132B', borderColor: '#00FF87', borderRadius: 8 }} />
                    <Area type="monotone" dataKey="soh" name="SOH %" stroke="#00FF87" strokeWidth={3} fillOpacity={1} fill="url(#sohGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* CHART 2: CHARGE CYCLE GRAPH */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ p: 1, height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(0, 229, 255, 0.2)' }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#F8F9FA' }}>
                  Charge Cycle Graph
                </Typography>
                <Chip label="342 Total Cycles" sx={{ backgroundColor: 'rgba(0, 229, 255, 0.15)', color: '#00E5FF', fontWeight: 800 }} size="small" />
              </Box>
              <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 2 }}>
                Monthly comparison between Standard AC and Fast DC Charging sessions.
              </Typography>

              <Box sx={{ height: 220, width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chargeCycleData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="month" stroke="#94A3B8" fontSize={11} />
                    <YAxis stroke="#94A3B8" fontSize={11} />
                    <RechartsTooltip contentStyle={{ backgroundColor: '#0B132B', borderColor: '#00E5FF', borderRadius: 8 }} />
                    <Bar dataKey="standardAC" name="Standard AC" fill="#00E5FF" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="fastDC" name="Fast DC" fill="#FFB800" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* CHART 3: MILEAGE CHART */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ p: 1, height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#F8F9FA' }}>
                  Mileage Chart
                </Typography>
                <Chip label="14,820 KM" color="secondary" size="small" sx={{ fontWeight: 800 }} />
              </Box>
              <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 2 }}>
                Monthly distance ridden (KM) and regenerative energy recovered (kWh).
              </Typography>

              <Box sx={{ height: 220, width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={mileageData}>
                    <defs>
                      <linearGradient id="mileageGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#B388FF" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#B388FF" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="month" stroke="#94A3B8" fontSize={11} />
                    <YAxis stroke="#94A3B8" fontSize={11} />
                    <RechartsTooltip contentStyle={{ backgroundColor: '#0B132B', borderColor: '#B388FF', borderRadius: 8 }} />
                    <Area type="monotone" dataKey="distanceKm" name="Distance (KM)" stroke="#B388FF" strokeWidth={3} fillOpacity={1} fill="url(#mileageGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* BOTTOM ROW: RECENT REPAIRS & RECENT AI CHATS */}
      <Grid container spacing={3.5}>
        {/* 4. RECENT REPAIRS TABLE */}
        <Grid item xs={12} lg={6}>
          <Card sx={{ height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(0, 255, 135, 0.2)' }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Avatar sx={{ backgroundColor: 'rgba(0, 255, 135, 0.15)', color: '#00FF87', border: '1px solid #00FF87' }}>
                    <RepairIcon />
                  </Avatar>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#F8F9FA' }}>
                    Recent Repairs
                  </Typography>
                </Stack>
                <Button size="small" onClick={() => navigate('/quote-generator')} sx={{ color: '#00FF87', fontWeight: 800 }}>
                  Create Quote
                </Button>
              </Box>

              <TableContainer sx={{ borderRadius: 2, backgroundColor: 'rgba(11, 19, 43, 0.6)' }}>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ '& th': { borderColor: 'rgba(255,255,255,0.08)', color: '#94A3B8', fontWeight: 700 } }}>
                      <TableCell>Repair ID</TableCell>
                      <TableCell>Service Package</TableCell>
                      <TableCell>Technician</TableCell>
                      <TableCell>Cost</TableCell>
                      <TableCell align="right">Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentRepairs.map((row) => (
                      <TableRow key={row.id} sx={{ '& td': { borderColor: 'rgba(255,255,255,0.05)', color: '#F8F9FA' } }}>
                        <TableCell sx={{ fontWeight: 700, color: '#00E5FF' }}>{row.id}</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>{row.service}</TableCell>
                        <TableCell sx={{ color: '#94A3B8' }}>{row.tech}</TableCell>
                        <TableCell sx={{ color: '#00FF87', fontWeight: 800 }}>{row.cost}</TableCell>
                        <TableCell align="right">
                          <Chip label={row.status} size="small" color="success" sx={{ fontWeight: 800, height: 20 }} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* 5. RECENT AI CHATS LOG */}
        <Grid item xs={12} lg={6}>
          <Card sx={{ height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(0, 229, 255, 0.2)' }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Avatar sx={{ backgroundColor: 'rgba(0, 229, 255, 0.15)', color: '#00E5FF', border: '1px solid #00E5FF' }}>
                    <ChatIcon />
                  </Avatar>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#F8F9FA' }}>
                    Recent AI Troubleshooting Chats
                  </Typography>
                </Stack>
                <Button size="small" onClick={() => navigate('/troubleshoot')} sx={{ color: '#00E5FF', fontWeight: 800 }}>
                  New AI Chat
                </Button>
              </Box>

              <Stack spacing={1.5}>
                {recentAiChats.map((chat) => (
                  <Box
                    key={chat.id}
                    onClick={() => navigate('/troubleshoot')}
                    sx={{
                      p: 1.5,
                      borderRadius: 2,
                      backgroundColor: 'rgba(11, 19, 43, 0.6)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        backgroundColor: 'rgba(11, 19, 43, 0.9)',
                        borderColor: '#00E5FF'
                      }
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0.5 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#00E5FF' }}>
                        💬 {chat.query}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#64748B' }}>
                        {chat.date}
                      </Typography>
                    </Box>
                    <Typography variant="caption" sx={{ color: '#CBD5E1', display: 'block' }}>
                      AI Result: {chat.result}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;
