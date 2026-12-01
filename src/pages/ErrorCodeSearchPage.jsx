import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Grid,
  Chip,
  Button,
  InputAdornment,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Stack,
  Alert,
  CircularProgress,
  Paper,
  Divider,
  MenuItem
} from '@mui/material';
import {
  Search as SearchIcon,
  ExpandMore as ExpandMoreIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  CheckCircle as CheckIcon,
  Build as FixIcon,
  Psychology as AiIcon,
  AccessTime as TimeIcon,
  MenuBook as ManualIcon,
  Tune as TuneIcon
} from '@mui/icons-material';
import { useLocation } from 'react-router-dom';
import { interpretErrorCodeApi } from '../api/aiApi';

const ErrorCodeSearchPage = () => {
  const location = useLocation();

  // Form inputs for Brand, Bike Model, Error Code
  const [brand, setBrand] = useState('VoltFix');
  const [model, setModel] = useState('Alpha E-Bike');
  const [errorCode, setErrorCode] = useState('BMS-09');

  // Interpretation state
  const [loading, setLoading] = useState(false);
  const [interpretation, setInterpretation] = useState({
    code: 'BMS-09',
    meaning: 'Cell Voltage Imbalance Exceeded across 14S lithium series pack.',
    cause: 'Cell #4 voltage delta exceeds 0.05V threshold relative to remaining 13 cell series banks during discharge.',
    possibleFix: [
      'Step 1: Connect 14S BMS diagnostic cable to CAN transceiver.',
      'Step 2: Run active cell balancing cycle via VoltFix BMS workstation software.',
      'Step 3: Test individual cell internal resistance (mΩ) if imbalance persists after balancing cycle.'
    ],
    estimatedRepairTime: '30-45 Minutes',
    safetyWarning: 'HIGH VOLTAGE & CHEMICAL HAZARD: Verify battery output terminals are isolated before opening BMS housing.',
    relatedManual: 'VoltFix Master Service Manual (14S BMS Edition), Page 34-36'
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const qParam = params.get('q') || params.get('code');
    if (qParam) {
      setErrorCode(qParam);
    }
  }, [location.search]);

  const handleInterpret = async (e) => {
    if (e) e.preventDefault();
    if (!errorCode.trim()) return;

    setLoading(true);
    try {
      const response = await interpretErrorCodeApi({
        brand,
        model,
        errorCode
      });
      if (response.data && response.data.data) {
        setInterpretation(response.data.data);
      }
    } catch (err) {
      console.error('[Error Code Interpret UI Error]:', err);
    } finally {
      setLoading(false);
    }
  };

  const sampleBrands = ['VoltFix', 'Bosch', 'Bafang', 'Shimano STEPS', 'Specialized', 'Super73'];

  return (
    <Box sx={{ color: '#F8F9FA', pb: 6 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#F8F9FA', display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <AiIcon sx={{ color: '#00FF87', fontSize: 36 }} />
          DTC Error Code Interpreter
        </Typography>
        <Typography variant="body1" sx={{ color: '#94A3B8', mt: 0.5 }}>
          Enter vehicle Brand, Bike Model, and DTC Error Code to query service manual vector DB and generate instant AI solutions.
        </Typography>
      </Box>

      {/* Input Form Card */}
      <Card sx={{ p: 1, mb: 4, backgroundColor: 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(12px)', border: '1px solid rgba(0, 255, 135, 0.2)' }}>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#00FF87', mb: 2.5, display: 'flex', alignItems: 'center', gap: 1 }}>
            <TuneIcon /> Query DTC Parameters
          </Typography>

          <form onSubmit={handleInterpret}>
            <Grid container spacing={2} alignItems="center">
              {/* Brand Selection */}
              <Grid item xs={12} sm={4} md={3}>
                <TextField
                  select
                  fullWidth
                  label="Brand"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  size="small"
                  InputLabelProps={{ shrink: true, style: { color: '#94A3B8' } }}
                  sx={{ input: { color: '#FFF' }, fieldset: { borderColor: 'rgba(255,255,255,0.15)' } }}
                >
                  {sampleBrands.map((b) => (
                    <MenuItem key={b} value={b}>{b}</MenuItem>
                  ))}
                </TextField>
              </Grid>

              {/* Bike Model Input */}
              <Grid item xs={12} sm={4} md={4}>
                <TextField
                  fullWidth
                  label="Bike Model"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder="e.g. Alpha E-Bike, Performance CX"
                  size="small"
                  InputLabelProps={{ shrink: true, style: { color: '#94A3B8' } }}
                  sx={{ input: { color: '#FFF' }, fieldset: { borderColor: 'rgba(255,255,255,0.15)' } }}
                />
              </Grid>

              {/* Error Code Input */}
              <Grid item xs={12} sm={4} md={3}>
                <TextField
                  fullWidth
                  label="Error Code"
                  value={errorCode}
                  onChange={(e) => setErrorCode(e.target.value)}
                  placeholder="e.g. BMS-09, E503, MOT-102"
                  size="small"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <ErrorIcon sx={{ color: '#FFB800' }} />
                      </InputAdornment>
                    )
                  }}
                  InputLabelProps={{ shrink: true, style: { color: '#94A3B8' } }}
                  sx={{ input: { color: '#FFF' }, fieldset: { borderColor: 'rgba(255,255,255,0.15)' } }}
                />
              </Grid>

              {/* Submit Button */}
              <Grid item xs={12} md={2}>
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <AiIcon />}
                  sx={{
                    py: 1.1,
                    fontWeight: 800,
                    backgroundColor: '#00FF87',
                    color: '#0B132B',
                    '&:hover': { backgroundColor: '#00E676' }
                  }}
                >
                  {loading ? 'Searching...' : 'Interpret'}
                </Button>
              </Grid>
            </Grid>
          </form>

          {/* Quick Presets */}
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 2, flexWrap: 'wrap', gap: 1 }}>
            <Typography variant="caption" sx={{ color: '#94A3B8', mr: 1 }}>Sample DTC Codes:</Typography>
            <Chip label="BMS-09" onClick={() => { setBrand('VoltFix'); setModel('Alpha E-Bike'); setErrorCode('BMS-09'); }} sx={{ cursor: 'pointer', fontWeight: 700 }} size="small" />
            <Chip label="E503 (Bosch)" onClick={() => { setBrand('Bosch'); setModel('Performance Line CX'); setErrorCode('E503'); }} sx={{ cursor: 'pointer', fontWeight: 700 }} size="small" />
            <Chip label="MOT-102" onClick={() => { setBrand('VoltFix'); setModel('Alpha E-Bike'); setErrorCode('MOT-102'); }} sx={{ cursor: 'pointer', fontWeight: 700 }} size="small" />
            <Chip label="W013 (Shimano)" onClick={() => { setBrand('Shimano STEPS'); setModel('EP8'); setErrorCode('W013'); }} sx={{ cursor: 'pointer', fontWeight: 700 }} size="small" />
          </Stack>
        </CardContent>
      </Card>

      {/* AI Interpretation Output View */}
      {interpretation && (
        <Stack spacing={3}>
          {/* Top Banner Card: Code & Repair Time */}
          <Card sx={{ p: 1, backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(0, 229, 255, 0.3)' }}>
            <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
              <Box>
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                  <Chip label={interpretation.code} sx={{ backgroundColor: '#00FF87', color: '#060A17', fontWeight: 900, fontSize: '1rem', px: 1 }} />
                  <Typography variant="h5" sx={{ fontWeight: 800, color: '#F8F9FA' }}>
                    {brand} {model} Fault Report
                  </Typography>
                </Stack>
                <Typography variant="body2" sx={{ color: '#94A3B8' }}>
                  Analyzed against vector database service manuals for {brand} {model}.
                </Typography>
              </Box>

              <Chip
                icon={<TimeIcon sx={{ color: '#00E5FF !important' }} />}
                label={`Est. Repair Time: ${interpretation.estimatedRepairTime}`}
                sx={{ backgroundColor: 'rgba(0, 229, 255, 0.15)', color: '#00E5FF', fontWeight: 800, fontSize: '0.95rem', py: 2, px: 1 }}
              />
            </CardContent>
          </Card>

          {/* Meaning & Cause Grid */}
          <Grid container spacing={3}>
            {/* Meaning Card */}
            <Grid item xs={12} md={6}>
              <Card sx={{ p: 1, height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <CardContent>
                  <Typography variant="subtitle2" sx={{ color: '#00E5FF', fontWeight: 800, mb: 1.5, letterSpacing: 0.5 }}>
                    📌 ERROR MEANING
                  </Typography>
                  <Paper sx={{ p: 2, backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 2, borderLeft: '4px solid #00E5FF' }}>
                    <Typography variant="body2" sx={{ color: '#E2E8F0', lineHeight: 1.6 }}>
                      {interpretation.meaning}
                    </Typography>
                  </Paper>
                </CardContent>
              </Card>
            </Grid>

            {/* Cause Card */}
            <Grid item xs={12} md={6}>
              <Card sx={{ p: 1, height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <CardContent>
                  <Typography variant="subtitle2" sx={{ color: '#FFB800', fontWeight: 800, mb: 1.5, letterSpacing: 0.5 }}>
                    🔍 ROOT CAUSE ANALYSIS
                  </Typography>
                  <Paper sx={{ p: 2, backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 2, borderLeft: '4px solid #FFB800' }}>
                    <Typography variant="body2" sx={{ color: '#E2E8F0', lineHeight: 1.6 }}>
                      {interpretation.cause}
                    </Typography>
                  </Paper>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Possible Fix Steps Card */}
          <Card sx={{ p: 1, backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <CardContent>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#00FF87', mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                <FixIcon /> RECOMMENDED REPAIR PROCEDURE (POSSIBLE FIX)
              </Typography>
              <Stack spacing={1.5}>
                {interpretation.possibleFix && interpretation.possibleFix.map((step, idx) => (
                  <Box key={idx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, p: 1.5, borderRadius: 2, backgroundColor: 'rgba(11, 19, 43, 0.6)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <Chip label={idx + 1} size="small" sx={{ backgroundColor: '#00FF87', color: '#060A17', fontWeight: 900, minWidth: 24, height: 24 }} />
                    <Typography variant="body2" sx={{ color: '#F8F9FA', lineHeight: 1.6 }}>
                      {step}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>

          {/* Safety Warning Banner */}
          <Alert
            severity="warning"
            icon={<WarningIcon sx={{ color: '#FFB800' }} />}
            sx={{
              backgroundColor: 'rgba(255, 184, 0, 0.12)',
              color: '#FFE082',
              border: '1px solid rgba(255, 184, 0, 0.3)',
              borderRadius: 2,
              fontWeight: 600
            }}
          >
            <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 0.5, color: '#FFB800' }}>
              SAFETY INSTRUCTIONS
            </Typography>
            {interpretation.safetyWarning}
          </Alert>

          {/* Related Manual Citation Card */}
          <Card sx={{ p: 1, backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <ManualIcon sx={{ color: '#00E5FF', fontSize: 28 }} />
              <Box>
                <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 700, display: 'block' }}>
                  RELEVANT SERVICE MANUAL CITATION
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#F8F9FA' }}>
                  {interpretation.relatedManual}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Stack>
      )}
    </Box>
  );
};

export default ErrorCodeSearchPage;
