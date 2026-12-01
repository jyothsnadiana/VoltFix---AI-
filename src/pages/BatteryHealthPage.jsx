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
  TextField,
  Slider,
  CircularProgress,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Alert
} from '@mui/material';
import {
  BatteryChargingFull as BatteryIcon,
  Thermostat as TempIcon,
  Autorenew as CycleIcon,
  FlashOn as FastChargeIcon,
  CheckCircle as CheckIcon,
  Speed as MileageIcon,
  HourglassTop as AgeIcon,
  Lightbulb as TipIcon,
  Warning as AlertIcon,
  Psychology as AiIcon,
  Tune as TuneIcon
} from '@mui/icons-material';
import { predictBatteryHealthApi } from '../api/aiApi';

const BatteryHealthPage = () => {
  // Input State
  const [inputs, setInputs] = useState({
    batteryAge: 18,
    chargeCycles: 280,
    storageTemperature: 28,
    batteryCapacity: 17.5,
    mileage: 6400
  });

  // Prediction Output State
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState({
    healthScore: 88,
    remainingLife: '2.8 Years / ~520 Cycles remaining',
    chargingTips: [
      'Cap daily charging state at 80% to reduce stress on cell anodes during short commutes.',
      'Allow battery pack to cool down to 25°C for 20 minutes after high-speed riding before plugging into charger.',
      'Store battery in a temperature-controlled area between 15°C and 25°C during off-season disuse.',
      'Perform a full 100% balance charge once every 30 days to re-align 14S BMS cell voltages.'
    ],
    replacementSuggestion: 'Battery is operating within healthy parameters. No replacement required for at least 24+ months.',
    urgency: 'Low'
  });

  const handleInputChange = (field, value) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  const handlePredict = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    try {
      const response = await predictBatteryHealthApi(inputs);
      if (response.data && response.data.data) {
        setPrediction(response.data.data);
      }
    } catch (error) {
      console.error('[Battery Predict UI Error]:', error);
    } finally {
      setLoading(false);
    }
  };

  // Helper for Health Score Colors
  const getScoreColor = (score) => {
    if (score >= 80) return '#00FF87'; // Bright Green
    if (score >= 65) return '#FFB800'; // Amber/Yellow
    return '#FF3838'; // Red
  };

  // Helper for Urgency Chip Color
  const getUrgencyChipColor = (urgency) => {
    switch (urgency?.toLowerCase()) {
      case 'low': return 'success';
      case 'medium': return 'info';
      case 'high': return 'warning';
      case 'critical': return 'error';
      default: return 'success';
    }
  };

  return (
    <Box sx={{ color: '#F8F9FA', pb: 6 }}>
      {/* Header Banner */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#F8F9FA', display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <AiIcon sx={{ color: '#00E5FF', fontSize: 36 }} />
          AI Battery Health & Longevity Predictor
        </Typography>
        <Typography variant="body1" sx={{ color: '#94A3B8', mt: 0.5 }}>
          Enter telemetry parameters to generate electrochemistry health scores, remaining lifespan, replacement advisories, and charging tips.
        </Typography>
      </Box>

      <Grid container spacing={3.5}>
        {/* Left Column: Input Form Card */}
        <Grid item xs={12} lg={5}>
          <Card sx={{ p: 1, backgroundColor: 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#00E5FF', mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                <TuneIcon /> Telemetry Inputs
              </Typography>

              <form onSubmit={handlePredict}>
                <Stack spacing={3}>
                  {/* Battery Age Input */}
                  <Box>
                    <Typography variant="subtitle2" sx={{ color: '#CBD5E1', mb: 1, display: 'flex', justifyContent: 'space-between' }}>
                      <span><AgeIcon sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} /> Battery Age (Months)</span>
                      <strong style={{ color: '#00E5FF' }}>{inputs.batteryAge} mos</strong>
                    </Typography>
                    <Slider
                      value={inputs.batteryAge}
                      onChange={(e, val) => handleInputChange('batteryAge', val)}
                      min={1}
                      max={60}
                      valueLabelDisplay="auto"
                      sx={{ color: '#00E5FF' }}
                    />
                  </Box>

                  {/* Charge Cycles Input */}
                  <Box>
                    <Typography variant="subtitle2" sx={{ color: '#CBD5E1', mb: 1, display: 'flex', justifyContent: 'space-between' }}>
                      <span><CycleIcon sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} /> Charge Cycles</span>
                      <strong style={{ color: '#00FF87' }}>{inputs.chargeCycles} cycles</strong>
                    </Typography>
                    <Slider
                      value={inputs.chargeCycles}
                      onChange={(e, val) => handleInputChange('chargeCycles', val)}
                      min={10}
                      max={1200}
                      step={10}
                      valueLabelDisplay="auto"
                      sx={{ color: '#00FF87' }}
                    />
                  </Box>

                  {/* Storage Temperature Input */}
                  <Box>
                    <Typography variant="subtitle2" sx={{ color: '#CBD5E1', mb: 1, display: 'flex', justifyContent: 'space-between' }}>
                      <span><TempIcon sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} /> Storage Temperature (°C)</span>
                      <strong style={{ color: inputs.storageTemperature > 30 ? '#FFB800' : '#00E5FF' }}>{inputs.storageTemperature} °C</strong>
                    </Typography>
                    <Slider
                      value={inputs.storageTemperature}
                      onChange={(e, val) => handleInputChange('storageTemperature', val)}
                      min={0}
                      max={55}
                      valueLabelDisplay="auto"
                      sx={{ color: inputs.storageTemperature > 30 ? '#FFB800' : '#00E5FF' }}
                    />
                  </Box>

                  {/* Battery Capacity & Mileage Inputs */}
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <TextField
                        fullWidth
                        label="Capacity (Ah)"
                        type="number"
                        value={inputs.batteryCapacity}
                        onChange={(e) => handleInputChange('batteryCapacity', parseFloat(e.target.value) || 0)}
                        size="small"
                        InputLabelProps={{ shrink: true, style: { color: '#94A3B8' } }}
                        sx={{ input: { color: '#FFF' }, fieldset: { borderColor: 'rgba(255,255,255,0.15)' } }}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        fullWidth
                        label="Mileage (Km)"
                        type="number"
                        value={inputs.mileage}
                        onChange={(e) => handleInputChange('mileage', parseFloat(e.target.value) || 0)}
                        size="small"
                        InputLabelProps={{ shrink: true, style: { color: '#94A3B8' } }}
                        sx={{ input: { color: '#FFF' }, fieldset: { borderColor: 'rgba(255,255,255,0.15)' } }}
                      />
                    </Grid>
                  </Grid>

                  {/* Predict Button */}
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={loading}
                    startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <AiIcon />}
                    sx={{
                      py: 1.5,
                      fontWeight: 800,
                      fontSize: '1rem',
                      background: 'linear-gradient(135deg, #00E5FF 0%, #00FF87 100%)',
                      color: '#0B132B',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #00C8E0 0%, #00E676 100%)'
                      }
                    }}
                  >
                    {loading ? 'Predicting Longevity...' : 'Run AI Health Prediction'}
                  </Button>
                </Stack>
              </form>
            </CardContent>
          </Card>
        </Grid>

        {/* Right Column: AI Output Results Cards */}
        <Grid item xs={12} lg={7}>
          <Stack spacing={3}>
            {/* Top Score & Remaining Life Row */}
            <Grid container spacing={2}>
              {/* Health Score Card with Progress Bar */}
              <Grid item xs={12} sm={6}>
                <Card sx={{ p: 1, backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                      <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 700, letterSpacing: 1 }}>
                        STATE OF HEALTH (SOH)
                      </Typography>
                      <Chip
                        label={`${prediction.urgency || 'Low'} Risk`}
                        color={getUrgencyChipColor(prediction.urgency)}
                        size="small"
                        sx={{ fontWeight: 800 }}
                      />
                    </Box>

                    <Typography variant="h2" sx={{ fontWeight: 900, color: getScoreColor(prediction.healthScore), my: 1 }}>
                      {prediction.healthScore}%
                    </Typography>

                    {/* Material UI Progress Bar */}
                    <Box sx={{ mt: 2 }}>
                      <LinearProgress
                        variant="determinate"
                        value={prediction.healthScore}
                        sx={{
                          height: 12,
                          borderRadius: 6,
                          backgroundColor: 'rgba(255,255,255,0.1)',
                          '& .MuiLinearProgress-bar': {
                            borderRadius: 6,
                            backgroundColor: getScoreColor(prediction.healthScore)
                          }
                        }}
                      />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              {/* Remaining Life Card */}
              <Grid item xs={12} sm={6}>
                <Card sx={{ p: 1, height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <CardContent sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
                    <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 700, letterSpacing: 1 }}>
                      REMAINING LIFESPAN
                    </Typography>
                    <Box sx={{ my: 1 }}>
                      <Typography variant="h5" sx={{ fontWeight: 800, color: '#00E5FF' }}>
                        {prediction.remainingLife}
                      </Typography>
                    </Box>
                    <Typography variant="caption" sx={{ color: '#64748B' }}>
                      Estimated battery life based on chemistry cycle decay rates.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* Replacement Suggestion Advisory Card */}
            <Card sx={{ p: 1, backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(0, 229, 255, 0.3)' }}>
              <CardContent>
                <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#00E5FF', mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <AlertIcon sx={{ color: '#FFB800' }} /> Replacement & Maintenance Suggestion
                </Typography>
                <Paper sx={{ p: 2, backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 2, borderLeft: '4px solid #00E5FF' }}>
                  <Typography variant="body2" sx={{ color: '#E2E8F0', lineHeight: 1.6 }}>
                    {prediction.replacementSuggestion}
                  </Typography>
                </Paper>
              </CardContent>
            </Card>

            {/* Charging Tips List Card */}
            <Card sx={{ p: 1, backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <CardContent>
                <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#00FF87', mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <TipIcon /> AI Recommended Charging & Longevity Tips
                </Typography>
                <List size="small" disablePadding>
                  {prediction.chargingTips && prediction.chargingTips.map((tip, idx) => (
                    <React.Fragment key={idx}>
                      <ListItem sx={{ py: 1, px: 0 }}>
                        <ListItemIcon sx={{ minWidth: 32 }}>
                          <CheckIcon sx={{ color: '#00FF87', fontSize: 18 }} />
                        </ListItemIcon>
                        <ListItemText
                          primary={tip}
                          primaryTypographyProps={{ variant: 'body2', style: { color: '#CBD5E1', lineHeight: 1.5 } }}
                        />
                      </ListItem>
                      {idx < prediction.chargingTips.length - 1 && <Divider sx={{ borderColor: 'rgba(255,255,255,0.05)' }} />}
                    </React.Fragment>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

export default BatteryHealthPage;
