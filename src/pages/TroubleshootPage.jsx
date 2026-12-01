import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  MenuItem,
  Select,
  FormControl,
  CircularProgress,
  Alert,
  Chip,
  Paper,
  Stack
} from '@mui/material';
import {
  Psychology as AiIcon,
  Security as SafetyIcon,
  Book as BookIcon,
  Send as SendIcon,
  Bolt as BoltIcon,
  AutoAwesome as SparkleIcon,
  Warning as WarningIcon
} from '@mui/icons-material';
import { requestDiagnosis } from '../api/aiApi';

const TroubleshootPage = () => {
  const [formData, setFormData] = useState({
    title: '',
    applianceType: 'BLDC Motor Controller',
    voltageLevel: '48V-72V (e-Bike / Scooter)',
    symptomsDescription: ''
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const applianceOptions = [
    'BLDC Motor Controller',
    'Lithium-Ion BMS Pack',
    'DC-DC Converter',
    'Regenerative Braking Sensor',
    'Throttle Position Hall Sensor',
    'Inverter MOSFET Board',
    'On-Board Charger (OBC)'
  ];

  const voltageOptions = [
    '36V-48V (Light e-Bike)',
    '48V-72V (e-Bike / Scooter)',
    '72V-96V (High-Power Scooter)',
    '300V-400V (EV Motorcycle / Car)'
  ];

  const presetQueries = [
    { title: 'BMS Cell Balance Delta Voltage Exceeded', type: 'Lithium-Ion BMS Pack', symptoms: 'Cell #4 reading 3.42V while remaining cells are 3.71V. BMS reporting Code E-01.' },
    { title: 'Motor Jerking on Throttle Acceleration', type: 'BLDC Motor Controller', symptoms: 'Phase wire overheating, motor stutters at low RPM. Hall sensor diagnostic check needed.' },
    { title: 'Thermal Cutoff During Fast Charge', type: 'On-Board Charger (OBC)', symptoms: 'Charger disconnects after 15 mins. Temp sensor reading 62°C.' }
  ];

  const handlePresetClick = (preset) => {
    setFormData({
      title: preset.title,
      applianceType: preset.type,
      voltageLevel: '48V-72V (e-Bike / Scooter)',
      symptomsDescription: preset.symptoms
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.symptomsDescription) {
      setError('Please provide both a diagnostic title and detailed symptom description.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const res = await requestDiagnosis(formData);
      if (res.success) {
        setResult(res.data);
      }
    } catch (err) {
      setError(err.message || 'AI Diagnosis request failed. Please check network connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ color: '#F8F9FA' }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#F8F9FA', mb: 0.5 }}>
          AI Diagnostic <span style={{ color: '#00FF87' }}>Workstation</span>
        </Typography>
        <Typography variant="body1" sx={{ color: '#94A3B8' }}>
          Submit EV symptoms to generate Gemini AI troubleshooting procedures and query vector knowledge bases.
        </Typography>
      </Box>

      {/* Preset Symptom Shortcuts */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="caption" sx={{ color: '#00FF87', fontWeight: 700, letterSpacing: 1, display: 'block', mb: 1 }}>
          QUICK DIAGNOSTIC PRESETS
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
          {presetQueries.map((p, idx) => (
            <Chip
              key={idx}
              icon={<SparkleIcon style={{ color: '#00FF87', fontSize: 16 }} />}
              label={p.title}
              onClick={() => handlePresetClick(p)}
              sx={{
                backgroundColor: 'rgba(0, 255, 135, 0.08)',
                color: '#F8F9FA',
                border: '1px solid rgba(0, 255, 135, 0.25)',
                fontWeight: 600,
                py: 2,
                '&:hover': { backgroundColor: 'rgba(0, 255, 135, 0.18)' }
              }}
            />
          ))}
        </Stack>
      </Box>

      <Grid container spacing={3}>
        {/* Form Inputs Panel */}
        <Grid item xs={12} lg={5}>
          <Card sx={{ border: '1px solid rgba(0, 255, 135, 0.2)' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#FFFFFF', mb: 2.5, display: 'flex', alignItems: 'center', gap: 1 }}>
                <AiIcon sx={{ color: '#00FF87' }} /> Fault Parameters Input
              </Typography>

              {error && (
                <Alert severity="error" sx={{ mb: 2, backgroundColor: 'rgba(255, 77, 77, 0.15)', color: '#FF7676' }}>
                  {error}
                </Alert>
              )}

              <form onSubmit={handleSubmit}>
                <Box sx={{ mb: 2.5 }}>
                  <Typography variant="caption" sx={{ color: '#00FF87', fontWeight: 600, mb: 0.8, display: 'block' }}>
                    DIAGNOSIS TITLE / ISSUE SUMMARY
                  </Typography>
                  <TextField
                    fullWidth
                    name="title"
                    placeholder="e.g. Overheating Primary Winding & Humming Noise"
                    value={formData.title}
                    onChange={handleChange}
                  />
                </Box>

                <Grid container spacing={2} sx={{ mb: 2.5 }}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" sx={{ color: '#00FF87', fontWeight: 600, mb: 0.8, display: 'block' }}>
                      EQUIPMENT TYPE
                    </Typography>
                    <FormControl fullWidth size="small">
                      <Select
                        name="applianceType"
                        value={formData.applianceType}
                        onChange={handleChange}
                        sx={{ backgroundColor: 'rgba(11, 19, 43, 0.6)', color: '#FFFFFF', borderRadius: 2.5 }}
                      >
                        {applianceOptions.map((opt) => (
                          <MenuItem key={opt} value={opt}>
                            {opt}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" sx={{ color: '#00FF87', fontWeight: 600, mb: 0.8, display: 'block' }}>
                      VOLTAGE RATING
                    </Typography>
                    <FormControl fullWidth size="small">
                      <Select
                        name="voltageLevel"
                        value={formData.voltageLevel}
                        onChange={handleChange}
                        sx={{ backgroundColor: 'rgba(11, 19, 43, 0.6)', color: '#FFFFFF', borderRadius: 2.5 }}
                      >
                        {voltageOptions.map((opt) => (
                          <MenuItem key={opt} value={opt}>
                            {opt}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>

                <Box sx={{ mb: 3 }}>
                  <Typography variant="caption" sx={{ color: '#00FF87', fontWeight: 600, mb: 0.8, display: 'block' }}>
                    DETAILED SYMPTOMS & OBSERVATIONS
                  </Typography>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    name="symptomsDescription"
                    placeholder="Describe thermal behavior, unusual smells, tripping history, voltage drop readings, or multimeter results..."
                    value={formData.symptomsDescription}
                    onChange={handleChange}
                  />
                </Box>

                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  color="secondary"
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
                  sx={{ py: 1.5, fontSize: '1rem' }}
                >
                  {loading ? 'Processing Gemini AI Scan...' : 'Execute AI Diagnosis'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </Grid>

        {/* Diagnostic Output Results Panel */}
        <Grid item xs={12} lg={7}>
          {result ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {/* Safety Warning Banner */}
              {result.diagnosis?.aiSolution?.safetyWarning && (
                <Paper
                  sx={{
                    p: 2.5,
                    backgroundColor: 'rgba(255, 77, 77, 0.12)',
                    border: '1px solid #FF4D4D',
                    borderRadius: 3,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 2
                  }}
                >
                  <WarningIcon sx={{ color: '#FF4D4D', fontSize: 32, mt: 0.5 }} />
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#FF7676' }}>
                      CRITICAL ELECTRICAL SAFETY ADVISORY
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#F8F9FA', mt: 0.5 }}>
                      {result.diagnosis.aiSolution.safetyWarning}
                    </Typography>
                  </Box>
                </Paper>
              )}

              {/* Gemini AI Resolution Card */}
              <Card sx={{ border: '1px solid rgba(0, 255, 135, 0.3)' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: 1 }}>
                      <AiIcon sx={{ color: '#00FF87' }} /> Gemini AI Diagnostic Plan
                    </Typography>
                    <Chip
                      label={`Confidence: ${Math.round((result.diagnosis.aiSolution.confidenceScore || 0.96) * 100)}%`}
                      color="secondary"
                      size="small"
                      sx={{ fontWeight: 700 }}
                    />
                  </Box>

                  <Typography variant="body1" sx={{ color: '#F8F9FA', mb: 3, lineHeight: 1.6, backgroundColor: 'rgba(11, 19, 43, 0.5)', p: 2, borderRadius: 2 }}>
                    {result.diagnosis?.aiSolution?.summary}
                  </Typography>

                  <Typography variant="subtitle2" sx={{ color: '#00FF87', fontWeight: 700, mb: 1.5 }}>
                    RECOMMENDED REPAIR STEPS:
                  </Typography>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    {result.diagnosis?.aiSolution?.steps?.map((step, idx) => (
                      <Box
                        key={idx}
                        sx={{
                          p: 1.8,
                          borderRadius: 2,
                          backgroundColor: 'rgba(11, 19, 43, 0.6)',
                          border: '1px solid rgba(255, 255, 255, 0.08)',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 1.5
                        }}
                      >
                        <Box
                          sx={{
                            minWidth: 26,
                            height: 26,
                            borderRadius: '50%',
                            backgroundColor: '#00FF87',
                            color: '#060A17',
                            fontWeight: 800,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.85rem'
                          }}
                        >
                          {idx + 1}
                        </Box>
                        <Typography variant="body2" sx={{ color: '#F8F9FA', pt: 0.2 }}>
                          {step}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Box>
          ) : (
            <Card
              sx={{
                height: '100%',
                minHeight: 400,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px dashed rgba(0, 255, 135, 0.2)',
                backgroundColor: 'rgba(11, 19, 43, 0.3)'
              }}
            >
              <CardContent sx={{ textAlign: 'center', p: 4 }}>
                <AiIcon sx={{ fontSize: 54, color: '#00FF87', opacity: 0.6, mb: 2 }} />
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#FFFFFF', mb: 1 }}>
                  Awaiting Diagnostic Parameters
                </Typography>
                <Typography variant="body2" sx={{ color: '#94A3B8', maxWidth: 450, mx: 'auto' }}>
                  Select a preset shortcut above or enter your EV fault symptoms on the left to trigger real-time Gemini AI diagnostic reasoning.
                </Typography>
              </CardContent>
            </Card>
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

export default TroubleshootPage;
