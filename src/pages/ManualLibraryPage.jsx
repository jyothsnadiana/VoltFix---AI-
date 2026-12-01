import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  TextField,
  Chip,
  Button,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  Avatar,
  CircularProgress,
  Alert,
  MenuItem
} from '@mui/material';
import {
  MenuBook as ManualIcon,
  Search as SearchIcon,
  Download as DownloadIcon,
  Visibility as ViewIcon,
  CloudUpload as UploadIcon,
  Delete as DeleteIcon,
  CheckCircle as CheckIcon,
  Tune as TuneIcon
} from '@mui/icons-material';
import { fetchManualsApi, uploadManualApi, deleteManualApi } from '../api/manualApi';

const ManualLibraryPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [manuals, setManuals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [activeManual, setActiveManual] = useState(null);

  // Upload Dialog State
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [file, setFile] = useState(null);
  const [uploadForm, setUploadForm] = useState({
    brand: 'VoltFix',
    model: 'Alpha E-Bike',
    manualName: 'VoltFix Alpha 14S BMS Service Guide',
    type: 'Battery & Power Systems'
  });

  const categories = [
    'All',
    'Battery & Power Systems',
    'Motor & Controller',
    'Brakes & Drivetrain',
    'Display & Firmware',
    'General Maintenance'
  ];

  const presetManuals = [
    {
      _id: 'MAN-ATHER',
      title: 'Ather 450X Apex Service & Repair Manual',
      motorBrand: 'VoltFix',
      bikeModel: 'Ather 450X',
      category: 'Battery & Power Systems',
      fileUrl: 'Ather_450X_Service_Manual.pdf',
      contentSummary: 'Official service procedures, torque specs, wiring schematics, and DTC troubleshooting workflows.'
    },
    {
      _id: 'MAN-BOSCH',
      title: 'Bosch Performance Line CX Diagnostic Guide',
      motorBrand: 'Bosch',
      bikeModel: 'Performance CX',
      category: 'Motor & Controller',
      fileUrl: 'Bosch_Performance_CX_Guide.pdf',
      contentSummary: 'Magnesium housing motor disassembly, rotor bearing replacement, and CAN bus error diagnostics.'
    },
    {
      _id: 'MAN-BAFANG',
      title: 'Bafang BBSHD 1000W Controller Tuning Manual',
      motorBrand: 'Bafang',
      bikeModel: 'BBSHD 1000W',
      category: 'Display & Firmware',
      fileUrl: 'Bafang_BBSHD_Tuning_Guide.pdf',
      contentSummary: 'Field weakening configuration, phase current limits, and display throttle calibration.'
    }
  ];

  const loadManuals = async () => {
    try {
      setLoading(true);
      const res = await fetchManualsApi();
      if (res.data && res.data.data && res.data.data.length > 0) {
        setManuals(res.data.data);
      } else {
        setManuals(presetManuals);
      }
    } catch (err) {
      console.warn('[Manuals Fetch Warning] Using preset manual catalog:', err.message);
      setManuals(presetManuals);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadManuals();
  }, []);

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setUploadError('Please select a valid PDF manual file to upload.');
      return;
    }

    setUploading(true);
    setUploadError('');
    setUploadSuccess('');

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('brand', uploadForm.brand);
      formData.append('model', uploadForm.model);
      formData.append('manualName', uploadForm.manualName);
      formData.append('type', uploadForm.type);

      const res = await uploadManualApi(formData);
      if (res.success) {
        setUploadSuccess(`Manual '${uploadForm.manualName}' successfully indexed into RAG pipeline!`);
        setFile(null);
        loadManuals();
        setTimeout(() => setUploadDialogOpen(false), 2000);
      }
    } catch (err) {
      setUploadError(err.message || 'Error uploading PDF manual to backend RAG pipeline.');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteManual = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete manual '${title}' and remove its vectors from Pinecone?`)) return;
    try {
      await deleteManualApi(id);
      setManuals(manuals.filter(m => m._id !== id));
    } catch (err) {
      console.error('[Delete Manual Error]:', err);
    }
  };

  const filteredManuals = manuals.filter((m) => {
    const matchesCategory = selectedCategory === 'All' || m.category === selectedCategory;
    const matchesSearch =
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (m.contentSummary && m.contentSummary.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (m.bikeModel && m.bikeModel.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (m.motorBrand && m.motorBrand.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <Box sx={{ color: '#F8F9FA', pb: 6 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#F8F9FA', mb: 0.5 }}>
            EV Technical Manual & RAG Library
          </Typography>
          <Typography variant="body1" sx={{ color: '#94A3B8' }}>
            Upload PDF workshop guides to index vector embeddings in Pinecone for Gemini AI troubleshooting queries.
          </Typography>
        </Box>

        <Button
          variant="contained"
          color="secondary"
          startIcon={<UploadIcon />}
          onClick={() => setUploadDialogOpen(true)}
          sx={{ fontWeight: 800 }}
        >
          Upload PDF Manual
        </Button>
      </Box>

      {/* Search & Category Filter */}
      <Card sx={{ p: 2, mb: 4, backgroundColor: 'rgba(17, 26, 46, 0.85)' }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={5}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search manual title, bike model, motor brand..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: '#00FF87' }} />
                  </InputAdornment>
                )
              }}
            />
          </Grid>
          <Grid item xs={12} md={7}>
            <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
              {categories.map((cat) => (
                <Chip
                  key={cat}
                  label={cat}
                  onClick={() => setSelectedCategory(cat)}
                  sx={{
                    fontWeight: 600,
                    backgroundColor: selectedCategory === cat ? '#00FF87' : 'rgba(255,255,255,0.06)',
                    color: selectedCategory === cat ? '#060A17' : '#94A3B8',
                    border: '1px solid rgba(0,255,135,0.2)',
                    '&:hover': { backgroundColor: selectedCategory === cat ? '#00E676' : 'rgba(0,255,135,0.1)' }
                  }}
                />
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Card>

      {/* Manuals Grid */}
      <Grid container spacing={3}>
        {filteredManuals.map((m) => (
          <Grid item xs={12} md={6} key={m._id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: 1, backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Avatar sx={{ backgroundColor: 'rgba(0, 229, 255, 0.15)', color: '#00E5FF', border: '1px solid #00E5FF' }}>
                      <ManualIcon />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.2, fontSize: '1.05rem', color: '#FFF' }}>
                        {m.title}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#00E5FF' }}>
                        {m.motorBrand} • {m.bikeModel} • {m.category}
                      </Typography>
                    </Box>
                  </Stack>

                  <Chip label="Pinecone RAG Indexed" color="success" size="small" sx={{ fontWeight: 800 }} />
                </Box>

                <Typography variant="body2" sx={{ color: '#94A3B8', mb: 2, lineHeight: 1.5 }}>
                  {m.contentSummary}
                </Typography>

                <Stack direction="row" spacing={1.5}>
                  <Button
                    variant="contained"
                    color="primary"
                    size="small"
                    startIcon={<ViewIcon />}
                    onClick={() => { setActiveManual(m); setOpenModal(true); }}
                    sx={{ flexGrow: 1 }}
                  >
                    View Manual
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    startIcon={<DeleteIcon />}
                    onClick={() => handleDeleteManual(m._id, m.title)}
                  >
                    Delete
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Upload PDF Dialog Modal */}
      <Dialog
        open={uploadDialogOpen}
        onClose={() => setUploadDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { backgroundColor: '#0B132B', border: '1px solid #00FF87', borderRadius: 3 } }}
      >
        <DialogTitle sx={{ color: '#F8F9FA', fontWeight: 800 }}>
          Upload PDF Service Manual for RAG Indexing
        </DialogTitle>
        <form onSubmit={handleUploadSubmit}>
          <DialogContent dividers sx={{ borderColor: 'rgba(255,255,255,0.1)' }}>
            {uploadSuccess && <Alert severity="success" sx={{ mb: 2 }}>{uploadSuccess}</Alert>}
            {uploadError && <Alert severity="error" sx={{ mb: 2 }}>{uploadError}</Alert>}

            <Stack spacing={2}>
              <TextField
                fullWidth
                label="Manual Name"
                value={uploadForm.manualName}
                onChange={(e) => setUploadForm({ ...uploadForm, manualName: e.target.value })}
                size="small"
              />
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Brand"
                    value={uploadForm.brand}
                    onChange={(e) => setUploadForm({ ...uploadForm, brand: e.target.value })}
                    size="small"
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Bike Model"
                    value={uploadForm.model}
                    onChange={(e) => setUploadForm({ ...uploadForm, model: e.target.value })}
                    size="small"
                  />
                </Grid>
              </Grid>

              <TextField
                select
                fullWidth
                label="Category"
                value={uploadForm.type}
                onChange={(e) => setUploadForm({ ...uploadForm, type: e.target.value })}
                size="small"
              >
                {categories.filter(c => c !== 'All').map(c => (
                  <MenuItem key={c} value={c}>{c}</MenuItem>
                ))}
              </TextField>

              {/* File Input */}
              <Button
                variant="outlined"
                component="label"
                color="secondary"
                startIcon={<UploadIcon />}
                sx={{ py: 1.5, borderStyle: 'dashed' }}
              >
                {file ? file.name : 'Select PDF Manual File (.pdf)'}
                <input
                  type="file"
                  accept="application/pdf"
                  hidden
                  onChange={(e) => setFile(e.target.files[0])}
                />
              </Button>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setUploadDialogOpen(false)} sx={{ color: '#94A3B8' }}>Cancel</Button>
            <Button
              type="submit"
              variant="contained"
              disabled={uploading}
              startIcon={uploading ? <CircularProgress size={18} color="inherit" /> : <UploadIcon />}
              sx={{ backgroundColor: '#00FF87', color: '#060A17', fontWeight: 800 }}
            >
              {uploading ? 'Parsing & Indexing...' : 'Upload & RAG Index'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default ManualLibraryPage;
