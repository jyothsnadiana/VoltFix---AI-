import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Chip,
  Stack,
  Avatar
} from '@mui/material';
import {
  Bolt as BoltIcon,
  Psychology as AiIcon,
  Build as BuildIcon,
  BatteryChargingFull as BatteryIcon,
  Speed as SpeedIcon,
  Shield as ShieldIcon,
  ArrowForward as ArrowForwardIcon,
  CheckCircle as CheckCircleIcon,
  Star as StarIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <AiIcon sx={{ fontSize: 36, color: '#00FF87' }} />,
      title: 'Gemini AI Neural Diagnostics',
      desc: 'Instant diagnostic reasoning trained on EV telemetry data, error codes, and schematics to pinpoint root causes in seconds.'
    },
    {
      icon: <BatteryIcon sx={{ fontSize: 36, color: '#00E5FF' }} />,
      title: 'BMS Cell Voltage Monitoring',
      desc: 'Real-time battery management system telemetry tracking cell balance, thermal dissipation, and degradation projections.'
    },
    {
      icon: <SpeedIcon sx={{ fontSize: 36, color: '#FFB800' }} />,
      title: 'Motor & Inverter Telemetry',
      desc: 'Live RPM, torque curve analysis, and phase current diagnostic checks for BLDC hub and mid-drive motors.'
    },
    {
      icon: <BuildIcon sx={{ fontSize: 36, color: '#FF4D4D' }} />,
      title: 'Instant Service Quote Gen',
      desc: 'Automated repair estimates based on replacement parts catalog, labor hours, and local service technician rates.'
    }
  ];

  const stats = [
    { value: '99.4%', label: 'Diagnostic Accuracy' },
    { value: '< 2.5s', label: 'AI Resolution Time' },
    { value: '15,000+', label: 'EV Manuals Indexed' },
    { value: '450+', label: 'DTC Error Codes' }
  ];

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#060A17', color: '#F8F9FA', overflowX: 'hidden' }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'radial-gradient(circle at 50% 20%, rgba(0, 255, 135, 0.12) 0%, rgba(6, 10, 23, 1) 70%)',
          pt: { xs: 8, md: 12 },
          pb: { xs: 10, md: 14 },
          borderBottom: '1px solid rgba(0, 255, 135, 0.15)'
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', maxWidth: 840, mx: 'auto' }}>
            <Chip
              icon={<BoltIcon style={{ color: '#00FF87' }} />}
              label="Next-Gen Electric Vehicle AI Diagnostics Platform"
              sx={{
                backgroundColor: 'rgba(0, 255, 135, 0.1)',
                color: '#00FF87',
                border: '1px solid rgba(0, 255, 135, 0.3)',
                fontWeight: 700,
                mb: 3,
                px: 1,
                py: 2
              }}
            />

            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.5rem', sm: '3.8rem', md: '4.5rem' },
                fontWeight: 800,
                lineHeight: 1.1,
                mb: 3,
                background: 'linear-gradient(135deg, #FFFFFF 30%, #00FF87 70%, #00E5FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              Precision Diagnostics for Next-Gen Electric Mobility
            </Typography>

            <Typography variant="h6" sx={{ color: '#94A3B8', fontWeight: 400, mb: 4, lineHeight: 1.6, px: { xs: 2, md: 4 } }}>
              VoltFix AI combines real-time BMS telemetry, motor analytics, vector RAG manual retrieval, and Gemini AI reasoning to empower technicians and EV owners.
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
              <Button
                variant="contained"
                color="secondary"
                size="large"
                endIcon={<ArrowForwardIcon />}
                onClick={() => navigate('/dashboard')}
                sx={{ py: 1.6, px: 4, fontSize: '1.05rem' }}
              >
                Launch Workstation
              </Button>

              <Button
                variant="contained"
                color="primary"
                size="large"
                onClick={() => navigate('/troubleshoot')}
                sx={{ py: 1.6, px: 4, fontSize: '1.05rem' }}
              >
                Try AI Troubleshooter
              </Button>
            </Stack>
          </Box>

          {/* Stats Bar */}
          <Grid container spacing={3} sx={{ mt: 8 }}>
            {stats.map((stat, idx) => (
              <Grid item xs={6} md={3} key={idx}>
                <Card
                  sx={{
                    textAlign: 'center',
                    p: 2,
                    backgroundColor: 'rgba(17, 26, 46, 0.6)',
                    borderColor: 'rgba(0, 255, 135, 0.15)'
                  }}
                >
                  <Typography variant="h3" sx={{ color: '#00FF87', fontWeight: 800 }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#94A3B8', mt: 0.5, fontWeight: 500 }}>
                    {stat.label}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Feature Grid Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>
            Complete Diagnostics Suite
          </Typography>
          <Typography variant="body1" sx={{ color: '#94A3B8', maxWidth: 600, mx: 'auto' }}>
            Built specifically for e-scooters, electric motorcycles, and e-bikes.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {features.map((feat, idx) => (
            <Grid item xs={12} sm={6} md={3} key={idx}>
              <Card
                sx={{
                  height: '100%',
                  p: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  backgroundColor: 'rgba(17, 26, 46, 0.7)',
                  '&:hover': {
                    borderColor: '#00FF87',
                    transform: 'translateY(-6px)'
                  }
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ mb: 2 }}>{feat.icon}</Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5 }}>
                    {feat.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#94A3B8', lineHeight: 1.6 }}>
                    {feat.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Call To Action Banner */}
      <Box sx={{ borderTop: '1px solid rgba(0, 255, 135, 0.15)', py: 8, backgroundColor: 'rgba(11, 19, 43, 0.5)' }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
            Ready to Upgrade Your EV Workshop?
          </Typography>
          <Typography variant="body1" sx={{ color: '#94A3B8', mb: 4 }}>
            Join hundreds of certified technicians and electric vehicle enthusiasts utilizing VoltFix AI.
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            size="large"
            onClick={() => navigate('/register')}
            sx={{ py: 1.5, px: 5 }}
          >
            Create Technician Account
          </Button>
        </Container>
      </Box>
    </Box>
  );
};

export default LandingPage;
