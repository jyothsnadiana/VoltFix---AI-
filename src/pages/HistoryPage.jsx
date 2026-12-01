import React, { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, Grid, Chip, CircularProgress, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import { fetchDiagnosisHistory } from '../api/aiApi';
import { FiClock, FiChevronDown, FiCheckCircle2, FiShieldAlert } from 'react-icons/fi';

const HistoryPage = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLogs = async () => {
      try {
        const res = await fetchDiagnosisHistory();
        if (res.success) {
          setLogs(res.data);
        }
      } catch (err) {
        console.warn('[HistoryPage] Error loading logs:', err.message);
      } finally {
        setLoading(false);
      }
    };
    loadLogs();
  }, []);

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#FFFFFF', mb: 0.5 }}>
          Diagnostic <span style={{ color: '#00FF87' }}>History Logs</span>
        </Typography>
        <Typography variant="body1" sx={{ color: '#94A3B8' }}>
          Historical record of all AI troubleshooting sessions, voltage readings, and Gemini solutions.
        </Typography>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress color="secondary" />
        </Box>
      ) : logs.length === 0 ? (
        <Card sx={{ p: 4, textAlign: 'center', backgroundColor: 'rgba(17, 26, 46, 0.6)' }}>
          <FiClock size={40} color="#00FF87" style={{ marginBottom: 12 }} />
          <Typography variant="h6" sx={{ color: '#FFFFFF' }}>
            No History Available
          </Typography>
          <Typography variant="body2" sx={{ color: '#94A3B8' }}>
            Run an AI diagnostic query in the Workstation to save reports here.
          </Typography>
        </Card>
      ) : (
        <Grid container spacing={2}>
          {logs.map((log) => (
            <Grid item xs={12} key={log._id}>
              <Accordion
                sx={{
                  backgroundColor: 'rgba(17, 26, 46, 0.85)',
                  border: '1px solid rgba(0, 255, 135, 0.15)',
                  borderRadius: '12px !important',
                  mb: 1.5,
                  '&:before': { display: 'none' }
                }}
              >
                <AccordionSummary expandIcon={<FiChevronDown color="#00FF87" />}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', pr: 2, flexWrap: 'wrap', gap: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <FiCheckCircle2 color="#00FF87" size={22} />
                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#FFFFFF' }}>
                          {log.title}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#94A3B8' }}>
                          {new Date(log.createdAt).toLocaleString()}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Chip label={log.applianceType} size="small" sx={{ backgroundColor: '#1C2541', color: '#00FF87' }} />
                      <Chip label={log.voltageLevel} size="small" variant="outlined" sx={{ borderColor: 'rgba(255,255,255,0.2)', color: '#F8F9FA' }} />
                    </Box>
                  </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', p: 3 }}>
                  <Typography variant="subtitle2" sx={{ color: '#00FF87', fontWeight: 600, mb: 1 }}>
                    FAULT DESCRIPTION:
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#94A3B8', mb: 2 }}>
                    {log.symptomsDescription}
                  </Typography>

                  <Typography variant="subtitle2" sx={{ color: '#00FF87', fontWeight: 600, mb: 1 }}>
                    GEMINI AI RESOLUTION:
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#F8F9FA', mb: 2, backgroundColor: 'rgba(11, 19, 43, 0.5)', p: 2, borderRadius: 2 }}>
                    {log.aiSolution?.summary}
                  </Typography>

                  {log.aiSolution?.steps?.length > 0 && (
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="caption" sx={{ color: '#00FF87', fontWeight: 700, mb: 1, display: 'block' }}>
                        STEPS EXECUTED:
                      </Typography>
                      {log.aiSolution.steps.map((step, idx) => (
                        <Typography key={idx} variant="body2" sx={{ color: '#94A3B8', ml: 2, mb: 0.5 }}>
                          • {step}
                        </Typography>
                      ))}
                    </Box>
                  )}

                  {log.aiSolution?.safetyWarning && (
                    <Box sx={{ p: 1.5, borderRadius: 2, backgroundColor: 'rgba(255, 77, 77, 0.1)', border: '1px solid rgba(255, 77, 77, 0.3)', display: 'flex', alignItems: 'center', gap: 1 }}>
                      <FiShieldAlert color="#FF4D4D" />
                      <Typography variant="caption" sx={{ color: '#FF8080', fontWeight: 600 }}>
                        {log.aiSolution.safetyWarning}
                      </Typography>
                    </Box>
                  )}
                </AccordionDetails>
              </Accordion>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default HistoryPage;
