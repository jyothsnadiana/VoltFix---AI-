import React, { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Switch,
  FormControlLabel,
  Select,
  MenuItem,
  Button,
  Divider,
  Chip,
  Slider,
  Paper,
  Stack,
  Alert
} from '@mui/material';
import {
  Settings as SettingsIcon,
  Psychology as AiIcon,
  Storage as DbIcon,
  Notifications as NotifIcon,
  Security as SecurityIcon,
  CheckCircle as CheckIcon,
  Save as SaveIcon
} from '@mui/icons-material';

const SettingsPage = () => {
  const [aiModel, setAiModel] = useState('gemini-1.5-flash');
  const [scanInterval, setScanInterval] = useState(5);
  const [autoRag, setAutoRag] = useState(true);
  const [soundAlerts, setSoundAlerts] = useState(true);
  const [pushNotifs, setPushNotifs] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <Box sx={{ color: '#F8F9FA' }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#F8F9FA', mb: 0.5 }}>
          System Preferences & Configuration
        </Typography>
        <Typography variant="body1" sx={{ color: '#94A3B8' }}>
          Configure Gemini AI inference models, CAN telemetry scan frequencies, and RAG vector indexes.
        </Typography>
      </Box>

      {savedSuccess && (
        <Alert severity="success" sx={{ mb: 3, backgroundColor: 'rgba(0, 255, 135, 0.15)', color: '#00FF87' }}>
          Settings updated successfully! System node re-configured.
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Left Settings Column */}
        <Grid item xs={12} md={6}>
          {/* AI Model Preferences */}
          <Card sx={{ p: 1, mb: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: '#00FF87', display: 'flex', alignItems: 'center', gap: 1 }}>
                <AiIcon /> Gemini AI Engine Settings
              </Typography>

              <Box sx={{ mb: 2.5 }}>
                <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 600, mb: 1, display: 'block' }}>
                  INFERENCE MODEL ENGINE
                </Typography>
                <Select
                  fullWidth
                  size="small"
                  value={aiModel}
                  onChange={(e) => setAiModel(e.target.value)}
                  sx={{ backgroundColor: 'rgba(11, 19, 43, 0.6)', color: '#FFFFFF', borderRadius: 2.5 }}
                >
                  <MenuItem value="gemini-1.5-flash">Gemini 1.5 Flash (Ultra Fast Telemetry Reasoning)</MenuItem>
                  <MenuItem value="gemini-1.5-pro">Gemini 1.5 Pro (Deep Multi-Modal Schematics Inspection)</MenuItem>
                </Select>
              </Box>

              <FormControlLabel
                control={
                  <Switch
                    checked={autoRag}
                    onChange={(e) => setAutoRag(e.target.checked)}
                    sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#00FF87' } }}
                  />
                }
                label={<Typography variant="body2" sx={{ fontWeight: 600 }}>Enable Automatic Pinecone RAG Manual Retrieval</Typography>}
              />
            </CardContent>
          </Card>

          {/* Telemetry Stream Intervals */}
          <Card sx={{ p: 1 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: '#00E5FF' }}>
                CAN Bus Telemetry Polling Rate
              </Typography>
              <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mb: 2 }}>
                Current Sampling Rate: <strong>{scanInterval} seconds</strong>
              </Typography>
              <Slider
                value={scanInterval}
                min={1}
                max={30}
                step={1}
                onChange={(e, val) => setScanInterval(val)}
                valueLabelDisplay="auto"
                sx={{ color: '#00E5FF' }}
              />
            </CardContent>
          </Card>
        </Grid>

        {/* Right Status Column */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, backgroundColor: 'rgba(17, 26, 46, 0.85)', borderRadius: 3, border: '1px solid rgba(0, 255, 135, 0.2)', mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: '#F8F9FA', display: 'flex', alignItems: 'center', gap: 1 }}>
              <DbIcon sx={{ color: '#00FF87' }} /> API & Integration Health
            </Typography>

            <Stack spacing={2}>
              <Box sx={{ p: 1.5, borderRadius: 2, backgroundColor: 'rgba(11, 19, 43, 0.6)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>Google Gemini API Key</Typography>
                <Chip icon={<CheckIcon style={{ color: '#00FF87' }} />} label="Connected" color="secondary" size="small" />
              </Box>
              <Box sx={{ p: 1.5, borderRadius: 2, backgroundColor: 'rgba(11, 19, 43, 0.6)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>Pinecone Vector DB Index</Typography>
                <Chip icon={<CheckIcon style={{ color: '#00FF87' }} />} label="Active (15,420 Vectors)" color="secondary" size="small" />
              </Box>
              <Box sx={{ p: 1.5, borderRadius: 2, backgroundColor: 'rgba(11, 19, 43, 0.6)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>CAN Transceiver Hardware</Typography>
                <Chip label="Virtual Stream" sx={{ backgroundColor: 'rgba(0, 229, 255, 0.15)', color: '#00E5FF', fontWeight: 700 }} size="small" />
              </Box>
            </Stack>
          </Paper>

          {/* Notifications Card */}
          <Card sx={{ p: 1, mb: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: '#FFB800', display: 'flex', alignItems: 'center', gap: 1 }}>
                <NotifIcon /> Alerts & Audio Feedback
              </Typography>
              <Stack spacing={1}>
                <FormControlLabel
                  control={<Switch checked={soundAlerts} onChange={(e) => setSoundAlerts(e.target.checked)} />}
                  label={<Typography variant="body2">Critical BMS Overvoltage Audio Beep</Typography>}
                />
                <FormControlLabel
                  control={<Switch checked={pushNotifs} onChange={(e) => setPushNotifs(e.target.checked)} />}
                  label={<Typography variant="body2">Push Notifications for DTC Faults</Typography>}
                />
              </Stack>
            </CardContent>
          </Card>

          <Button
            fullWidth
            variant="contained"
            color="secondary"
            size="large"
            startIcon={<SaveIcon />}
            onClick={handleSave}
            sx={{ py: 1.5 }}
          >
            Save All Preferences
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SettingsPage;
