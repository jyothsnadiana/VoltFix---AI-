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
  ToggleButton,
  ToggleButtonGroup
} from '@mui/material';
import {
  Bolt as BoltIcon,
  Email as EmailIcon,
  Lock as LockIcon,
  Person as PersonIcon,
  TwoWheeler as BikeIcon,
  Visibility,
  VisibilityOff,
  ArrowForward as ArrowForwardIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('technician');
  const [evModel, setEvModel] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await register({ name, email, password, role, evModel });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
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
                Join <span style={{ color: '#00FF87' }}>VoltFix AI</span>
              </Typography>
              <Typography variant="body2" sx={{ color: '#94A3B8', mt: 0.5 }}>
                Create your EV Diagnostic Profile
              </Typography>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 2, borderRadius: 2, backgroundColor: 'rgba(255, 77, 77, 0.1)', color: '#FF7676' }}>
                {error}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 600, mb: 1, display: 'block' }}>
                    SELECT ACCOUNT TYPE
                  </Typography>
                  <ToggleButtonGroup
                    value={role}
                    exclusive
                    onChange={(e, val) => val && setRole(val)}
                    fullWidth
                    sx={{
                      '& .MuiToggleButton-root': {
                        color: '#94A3B8',
                        borderColor: 'rgba(255,255,255,0.12)',
                        '&.Mui-selected': {
                          color: '#00FF87',
                          backgroundColor: 'rgba(0, 255, 135, 0.12)',
                          borderColor: '#00FF87',
                          fontWeight: 700
                        }
                      }
                    }}
                  >
                    <ToggleButton value="technician">Service Tech</ToggleButton>
                    <ToggleButton value="owner">EV Owner</ToggleButton>
                  </ToggleButtonGroup>
                </Box>

                <TextField
                  fullWidth
                  label="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon sx={{ color: '#00FF87' }} />
                      </InputAdornment>
                    )
                  }}
                />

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
                  label="EV Model / Make"
                  placeholder="e.g. Ather 450X, Ola S1 Pro"
                  value={evModel}
                  onChange={(e) => setEvModel(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <BikeIcon sx={{ color: '#00E5FF' }} />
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
                  sx={{ py: 1.5, fontSize: '1rem', mt: 1 }}
                >
                  {loading ? 'Creating Profile...' : 'Complete Registration'}
                </Button>
              </Stack>
            </form>

            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Typography variant="body2" sx={{ color: '#94A3B8' }}>
                Already registered?{' '}
                <Link
                  component="button"
                  underline="hover"
                  onClick={() => navigate('/login')}
                  sx={{ color: '#00FF87', fontWeight: 700 }}
                >
                  Sign In
                </Link>
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default RegisterPage;
