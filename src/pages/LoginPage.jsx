import React, { useState } from 'react';
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Alert,
  InputAdornment,
  IconButton,
  Link,
  Stack,
  Divider,
  Chip
} from '@mui/material';
import {
  Bolt as BoltIcon,
  Email as EmailIcon,
  Lock as LockIcon,
  Visibility,
  VisibilityOff,
  ArrowForward as ArrowForwardIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || err.response?.data?.message || 'Invalid email or password credentials.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoCreds = () => {
    setEmail('tech@voltfix.ai');
    setPassword('VoltFix2026!');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#060A17',
        background: 'radial-gradient(circle at 50% 30%, rgba(0, 255, 135, 0.1) 0%, rgba(6, 10, 23, 1) 70%)',
        p: 2
      }}
    >
      <Container maxWidth="xs">
        <Card
          sx={{
            p: { xs: 2, sm: 3 },
            backgroundColor: 'rgba(17, 26, 46, 0.85)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(0, 255, 135, 0.25)',
            borderRadius: 4,
            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.6)'
          }}
        >
          <CardContent sx={{ p: 1 }}>
            {/* Header / Logo */}
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Box
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: '14px',
                  backgroundColor: 'rgba(0, 255, 135, 0.15)',
                  border: '1.5px solid #00FF87',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#00FF87',
                  mb: 1.5,
                  boxShadow: '0 0 20px rgba(0, 255, 135, 0.3)'
                }}
              >
                <BoltIcon sx={{ fontSize: 32 }} />
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 800, color: '#F8F9FA' }}>
                Sign In to <span style={{ color: '#00FF87' }}>VoltFix</span>
              </Typography>
              <Typography variant="body2" sx={{ color: '#94A3B8', mt: 0.5 }}>
                Access AI Workstation & EV Telemetry
              </Typography>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 2, borderRadius: 2, backgroundColor: 'rgba(255, 77, 77, 0.1)', color: '#FF7676' }}>
                {error}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <Stack spacing={2.5}>
                <TextField
                  fullWidth
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon sx={{ color: '#00FF87' }} />
                      </InputAdornment>
                    )
                  }}
                />

                <TextField
                  fullWidth
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon sx={{ color: '#00FF87' }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" sx={{ color: '#94A3B8' }}>
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />

                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  color="secondary"
                  size="large"
                  disabled={loading}
                  endIcon={<ArrowForwardIcon />}
                  sx={{ py: 1.5, fontSize: '1rem' }}
                >
                  {loading ? 'Authenticating...' : 'Sign In Workstation'}
                </Button>
              </Stack>
            </form>

            <Divider sx={{ my: 3, borderColor: 'rgba(255, 255, 255, 0.1)' }}>
              <Chip label="DEMO LOGIN" size="small" sx={{ backgroundColor: 'rgba(0, 229, 255, 0.1)', color: '#00E5FF', fontSize: '0.7rem', fontWeight: 700 }} />
            </Divider>

            <Button
              fullWidth
              variant="outlined"
              color="primary"
              onClick={fillDemoCreds}
              sx={{ py: 1, textTransform: 'none' }}
            >
              Fill Demo Technician Credentials
            </Button>

            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Typography variant="body2" sx={{ color: '#94A3B8' }}>
                Don't have an account?{' '}
                <Link
                  component="button"
                  underline="hover"
                  onClick={() => navigate('/register')}
                  sx={{ color: '#00FF87', fontWeight: 700 }}
                >
                  Register Here
                </Link>
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default LoginPage;
