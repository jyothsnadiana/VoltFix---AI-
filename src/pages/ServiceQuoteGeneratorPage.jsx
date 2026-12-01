import React, { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Paper,
  Stack,
  Chip,
  CircularProgress,
  Divider,
  Alert
} from '@mui/material';
import {
  ReceiptLong as QuoteIcon,
  Print as PrintIcon,
  Build as PartIcon,
  AttachMoney as CostIcon,
  AccessTime as LaborIcon,
  Warning as UrgencyIcon,
  MedicalServices as ServiceIcon,
  Psychology as AiIcon,
  Tune as TuneIcon,
  CheckCircle as CheckIcon
} from '@mui/icons-material';
import { generateSmartQuoteApi } from '../api/aiApi';

const ServiceQuoteGeneratorPage = () => {
  // Input State
  const [description, setDescription] = useState('Motor cuts out and BMS status LED flashes red under heavy acceleration above 25 km/h.');
  const [brand, setBrand] = useState('VoltFix');
  const [bikeModel, setBikeModel] = useState('Alpha E-Bike');
  const [customerName, setCustomerName] = useState('John Doe');

  // AI Quote State
  const [loading, setLoading] = useState(false);
  const [quote, setQuote] = useState({
    faultyPart: '14S Lithium BMS Circuit Board & Phase Wire Harness',
    estimatedCost: '$180 - $240',
    laborTime: '1.5 - 2.0 Hours',
    urgency: 'High',
    suggestedService: 'VoltFix Certified Powertrain Overhaul & Active BMS Balancing'
  });

  const handleGenerateQuote = async (e) => {
    if (e) e.preventDefault();
    if (!description.trim()) return;

    setLoading(true);
    try {
      const response = await generateSmartQuoteApi({
        description,
        brand,
        bikeModel
      });
      if (response.data && response.data.data) {
        setQuote(response.data.data);
      }
    } catch (err) {
      console.error('[Smart Quote UI Error]:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Helper for Urgency Chip Color
  const getUrgencyChipColor = (urgency) => {
    switch (urgency?.toLowerCase()) {
      case 'low': return 'success';
      case 'medium': return 'info';
      case 'high': return 'warning';
      case 'critical': return 'error';
      default: return 'warning';
    }
  };

  const presetIssues = [
    'Motor cuts out under heavy acceleration and BMS flashes red',
    'Battery range dropped by 40% and cell voltage delta is high',
    'Throttle unresponsive and display shows Hall Sensor error',
    'Charger LED blinks red and refuses to initiate charging'
  ];

  return (
    <Box sx={{ color: '#F8F9FA', pb: 6 }}>
      {/* Header Banner */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#F8F9FA', display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <AiIcon sx={{ color: '#00FF87', fontSize: 36 }} />
            AI Smart Service Quote Generator
          </Typography>
          <Typography variant="body1" sx={{ color: '#94A3B8', mt: 0.5 }}>
            Describe vehicle issue to generate automated repair quotes with Faulty Part, Estimated Cost, Labor Time, Urgency, and Suggested Service.
          </Typography>
        </Box>
        <Button
          variant="contained"
          color="secondary"
          startIcon={<PrintIcon />}
          onClick={handlePrint}
          sx={{ fontWeight: 800 }}
        >
          Print / Export PDF Quote
        </Button>
      </Box>

      {/* Input Section Card */}
      <Card sx={{ p: 1, mb: 4, backgroundColor: 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(12px)', border: '1px solid rgba(0, 255, 135, 0.2)' }}>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#00FF87', mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <TuneIcon /> Vehicle & Issue Specifications
          </Typography>

          <form onSubmit={handleGenerateQuote}>
            <Grid container spacing={2} sx={{ mb: 2 }}>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Customer Name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  size="small"
                  InputLabelProps={{ shrink: true, style: { color: '#94A3B8' } }}
                  sx={{ input: { color: '#FFF' }, fieldset: { borderColor: 'rgba(255,255,255,0.15)' } }}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Brand"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  size="small"
                  InputLabelProps={{ shrink: true, style: { color: '#94A3B8' } }}
                  sx={{ input: { color: '#FFF' }, fieldset: { borderColor: 'rgba(255,255,255,0.15)' } }}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Bike Model"
                  value={bikeModel}
                  onChange={(e) => setBikeModel(e.target.value)}
                  size="small"
                  InputLabelProps={{ shrink: true, style: { color: '#94A3B8' } }}
                  sx={{ input: { color: '#FFF' }, fieldset: { borderColor: 'rgba(255,255,255,0.15)' } }}
                />
              </Grid>
            </Grid>

            {/* Issue Description Text Box */}
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Describe Bike Issue / Symptoms"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what is wrong with the bike (e.g. grinding noise, thermal cutoff, battery drain)..."
              InputLabelProps={{ shrink: true, style: { color: '#94A3B8' } }}
              sx={{ mb: 2, textarea: { color: '#FFF' }, fieldset: { borderColor: 'rgba(255,255,255,0.15)' } }}
            />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
              <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                <Typography variant="caption" sx={{ color: '#94A3B8', mr: 1, alignSelf: 'center' }}>Presets:</Typography>
                {presetIssues.map((p, idx) => (
                  <Chip
                    key={idx}
                    label={p.substring(0, 35) + '...'}
                    onClick={() => { setDescription(p); }}
                    size="small"
                    sx={{ cursor: 'pointer', backgroundColor: 'rgba(255,255,255,0.06)', color: '#CBD5E1' }}
                  />
                ))}
              </Stack>

              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={loading}
                startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <AiIcon />}
                sx={{
                  py: 1.2,
                  px: 4,
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #00FF87 0%, #00E5FF 100%)',
                  color: '#0B132B',
                  '&:hover': { background: 'linear-gradient(135deg, #00E676 0%, #00C8E0 100%)' }
                }}
              >
                {loading ? 'Analyzing Issue...' : 'Generate Smart AI Quote'}
              </Button>
            </Box>
          </form>
        </CardContent>
      </Card>

      {/* AI Quote Output Section - 5 Beautiful Material UI Cards */}
      {quote && (
        <Stack spacing={3}>
          <Typography variant="h5" sx={{ fontWeight: 800, color: '#F8F9FA', display: 'flex', alignItems: 'center', gap: 1 }}>
            <QuoteIcon sx={{ color: '#00FF87' }} /> Smart Service Quote Breakdown
          </Typography>

          {/* 5 Material UI Cards Grid */}
          <Grid container spacing={3}>
            {/* CARD 1: FAULTY PART */}
            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ p: 1, height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(0, 255, 135, 0.3)', borderRadius: 3 }}>
                <CardContent sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <Typography variant="caption" sx={{ color: '#00FF87', fontWeight: 800, letterSpacing: 1, mb: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <PartIcon sx={{ fontSize: 18 }} /> 1. FAULTY PART
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#F8F9FA', my: 1 }}>
                    {quote.faultyPart}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#94A3B8', mt: 'auto' }}>
                    Component identified for replacement or diagnostic overhaul.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* CARD 2: ESTIMATED COST */}
            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ p: 1, height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(0, 229, 255, 0.3)', borderRadius: 3 }}>
                <CardContent sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <Typography variant="caption" sx={{ color: '#00E5FF', fontWeight: 800, letterSpacing: 1, mb: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <CostIcon sx={{ fontSize: 18 }} /> 2. ESTIMATED COST
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 900, color: '#00FF87', my: 1 }}>
                    {quote.estimatedCost}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#94A3B8', mt: 'auto' }}>
                    Includes OEM replacement parts & certified technician labor.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* CARD 3: LABOR TIME */}
            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ p: 1, height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 3 }}>
                <CardContent sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <Typography variant="caption" sx={{ color: '#FFB800', fontWeight: 800, letterSpacing: 1, mb: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <LaborIcon sx={{ fontSize: 18 }} /> 3. LABOR TIME
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 900, color: '#FFB800', my: 1 }}>
                    {quote.laborTime}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#94A3B8', mt: 'auto' }}>
                    Standard workshop installation & CAN bus testing time.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* CARD 4: URGENCY */}
            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ p: 1, height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 3 }}>
                <CardContent sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 800, letterSpacing: 1, mb: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <UrgencyIcon sx={{ fontSize: 18, color: '#FF4D4D' }} /> 4. REPAIR URGENCY
                  </Typography>
                  <Box sx={{ my: 1 }}>
                    <Chip
                      label={`${quote.urgency || 'High'} Priority`}
                      color={getUrgencyChipColor(quote.urgency)}
                      sx={{ fontWeight: 900, fontSize: '1rem', py: 2.2, px: 1.5 }}
                    />
                  </Box>
                  <Typography variant="caption" sx={{ color: '#94A3B8', mt: 'auto' }}>
                    Risk assessment level based on fault severity.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* CARD 5: SUGGESTED SERVICE */}
            <Grid item xs={12} sm={12} md={8}>
              <Card sx={{ p: 1, height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(0, 229, 255, 0.3)', borderRadius: 3 }}>
                <CardContent sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <Typography variant="caption" sx={{ color: '#00E5FF', fontWeight: 800, letterSpacing: 1, mb: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <ServiceIcon sx={{ fontSize: 18 }} /> 5. SUGGESTED SERVICE PACKAGE
                  </Typography>
                  <Paper sx={{ p: 2, my: 1, backgroundColor: 'rgba(0,0,0,0.3)', borderLeft: '4px solid #00FF87', borderRadius: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: '#F8F9FA' }}>
                      {quote.suggestedService}
                    </Typography>
                  </Paper>
                  <Typography variant="caption" sx={{ color: '#94A3B8', mt: 'auto' }}>
                    Recommended comprehensive workshop package for complete resolution.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Printable Invoice Paper Summary */}
          <Paper
            sx={{
              p: 4,
              mt: 2,
              backgroundColor: '#0B132B',
              border: '1.5px solid #00FF87',
              borderRadius: 4,
              boxShadow: '0 8px 32px rgba(0, 255, 135, 0.15)'
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 1 }}>
              <Typography variant="h5" sx={{ fontWeight: 800, color: '#FFFFFF' }}>
                VoltFix <span style={{ color: '#00FF87' }}>AI</span> Official Workshop Repair Estimate
              </Typography>
              <Chip label="Verified AI Estimate" color="success" sx={{ fontWeight: 800 }} />
            </Box>

            <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.1)' }} />

            <Grid container spacing={2} sx={{ mb: 2 }}>
              <Grid item xs={6} sm={3}>
                <Typography variant="caption" sx={{ color: '#94A3B8' }}>CUSTOMER</Typography>
                <Typography variant="subtitle2" sx={{ color: '#FFF', fontWeight: 700 }}>{customerName}</Typography>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Typography variant="caption" sx={{ color: '#94A3B8' }}>VEHICLE</Typography>
                <Typography variant="subtitle2" sx={{ color: '#00FF87', fontWeight: 700 }}>{brand} {bikeModel}</Typography>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Typography variant="caption" sx={{ color: '#94A3B8' }}>ESTIMATED TIME</Typography>
                <Typography variant="subtitle2" sx={{ color: '#FFB800', fontWeight: 700 }}>{quote.laborTime}</Typography>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Typography variant="caption" sx={{ color: '#94A3B8' }}>URGENCY</Typography>
                <Typography variant="subtitle2" sx={{ color: '#FF4D4D', fontWeight: 700 }}>{quote.urgency}</Typography>
              </Grid>
            </Grid>

            <Box sx={{ p: 2, borderRadius: 2, backgroundColor: 'rgba(0, 255, 135, 0.1)', border: '1px solid #00FF87', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#FFF' }}>TOTAL ESTIMATED COST</Typography>
              <Typography variant="h3" sx={{ fontWeight: 900, color: '#00FF87' }}>{quote.estimatedCost}</Typography>
            </Box>
          </Paper>
        </Stack>
      )}
    </Box>
  );
};

export default ServiceQuoteGeneratorPage;
