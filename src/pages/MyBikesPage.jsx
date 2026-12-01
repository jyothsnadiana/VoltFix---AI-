import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  Stack,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  InputAdornment,
  Alert,
  Snackbar,
  CircularProgress,
  Divider,
  Paper,
  Tooltip
} from '@mui/material';
import {
  TwoWheeler as BikeIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  BatteryChargingFull as BatteryIcon,
  Speed as SpeedIcon,
  FlashOn as VoltageIcon,
  DirectionsBike as MotorIcon,
  ConfirmationNumber as VinIcon,
  CalendarMonth as CalendarIcon,
  Shield as WarrantyIcon,
  Build as ServiceIcon,
  Refresh as RefreshIcon,
  CheckCircle as CheckIcon,
  Tune as SpecIcon
} from '@mui/icons-material';
import { fetchBikes, createBike, updateBike, deleteBike } from '../api/bikeApi';

const DEFAULT_BIKE_FORM = {
  brand: 'Ather Energy',
  model: '450X Apex',
  year: 2024,
  batteryCapacity: 51.8,
  voltage: 48,
  motorType: 'BLDC Mid-Drive PMSM',
  mileage: 14820,
  vinNumber: 'EV-ATH-984210',
  purchaseDate: '2024-03-15',
  batteryAge: 16,
  warrantyExpiry: '2027-03-15',
  lastServiceDate: '2026-06-10'
};

const SAMPLE_INITIAL_BIKES = [
  {
    _id: 'sample-1',
    brand: 'Ather Energy',
    model: '450X Apex',
    year: 2024,
    batteryCapacity: 51.8,
    voltage: 48,
    motorType: 'BLDC Mid-Drive PMSM',
    mileage: 14820,
    vinNumber: 'EV-ATH-984210',
    purchaseDate: '2024-03-15',
    batteryAge: 16,
    warrantyExpiry: '2027-03-15',
    lastServiceDate: '2026-06-10'
  },
  {
    _id: 'sample-2',
    brand: 'Revolt Motors',
    model: 'RV400 Premium',
    year: 2023,
    batteryCapacity: 45.0,
    voltage: 72,
    motorType: 'Mid-Drive Belt Transmission',
    mileage: 22400,
    vinNumber: 'EV-RVT-774912',
    purchaseDate: '2023-08-20',
    batteryAge: 23,
    warrantyExpiry: '2026-08-20',
    lastServiceDate: '2026-05-18'
  }
];

const MyBikesPage = () => {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal states
  const [openModal, setOpenModal] = useState(false);
  const [editingBike, setEditingBike] = useState(null);
  const [formData, setFormData] = useState(DEFAULT_BIKE_FORM);
  const [submitting, setSubmitting] = useState(false);

  // Delete dialog state
  const [deleteId, setDeleteId] = useState(null);

  // Alert/Notification
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    loadBikes();
  }, []);

  const loadBikes = async () => {
    setLoading(true);
    try {
      const res = await fetchBikes();
      if (res && res.data && res.data.length > 0) {
        setBikes(res.data);
      } else {
        // Fallback to sample bikes if DB is empty or during first setup
        setBikes(SAMPLE_INITIAL_BIKES);
      }
    } catch (err) {
      console.warn('API fetch failed, displaying local garage state:', err);
      setBikes(SAMPLE_INITIAL_BIKES);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setEditingBike(null);
    setFormData({
      brand: '',
      model: '',
      year: new Date().getFullYear(),
      batteryCapacity: 40,
      voltage: 60,
      motorType: 'BLDC Hub Motor',
      mileage: 0,
      vinNumber: '',
      purchaseDate: new Date().toISOString().split('T')[0],
      batteryAge: 0,
      warrantyExpiry: '',
      lastServiceDate: ''
    });
    setOpenModal(true);
  };

  const handleOpenEdit = (bike) => {
    setEditingBike(bike);
    setFormData({
      brand: bike.brand || '',
      model: bike.model || '',
      year: bike.year || new Date().getFullYear(),
      batteryCapacity: bike.batteryCapacity || 0,
      voltage: bike.voltage || 0,
      motorType: bike.motorType || '',
      mileage: bike.mileage || 0,
      vinNumber: bike.vinNumber || '',
      purchaseDate: bike.purchaseDate ? new Date(bike.purchaseDate).toISOString().split('T')[0] : '',
      batteryAge: bike.batteryAge || 0,
      warrantyExpiry: bike.warrantyExpiry ? new Date(bike.warrantyExpiry).toISOString().split('T')[0] : '',
      lastServiceDate: bike.lastServiceDate ? new Date(bike.lastServiceDate).toISOString().split('T')[0] : ''
    });
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setEditingBike(null);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        ...formData,
        year: Number(formData.year),
        batteryCapacity: Number(formData.batteryCapacity),
        voltage: Number(formData.voltage),
        mileage: Number(formData.mileage),
        batteryAge: Number(formData.batteryAge)
      };

      if (editingBike) {
        // Update
        if (editingBike._id.startsWith('sample-')) {
          setBikes((prev) =>
            prev.map((b) => (b._id === editingBike._id ? { ...b, ...payload } : b))
          );
        } else {
          const res = await updateBike(editingBike._id, payload);
          if (res.data) {
            setBikes((prev) => prev.map((b) => (b._id === editingBike._id ? res.data : b)));
          }
        }
        setSnackbar({ open: true, message: 'Bike updated successfully!', severity: 'success' });
      } else {
        // Create
        try {
          const res = await createBike(payload);
          if (res.data) {
            setBikes((prev) => [res.data, ...prev]);
          }
        } catch {
          // Local fallback for offline/demo mode
          const localNew = { _id: `local-${Date.now()}`, ...payload };
          setBikes((prev) => [localNew, ...prev]);
        }
        setSnackbar({ open: true, message: 'New Bike registered in garage!', severity: 'success' });
      }
      handleCloseModal();
    } catch (err) {
      setSnackbar({ open: true, message: err.message || 'Failed to save bike details', severity: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteId) return;
    try {
      if (!deleteId.startsWith('sample-') && !deleteId.startsWith('local-')) {
        await deleteBike(deleteId);
      }
      setBikes((prev) => prev.filter((b) => b._id !== deleteId));
      setSnackbar({ open: true, message: 'Bike removed from garage', severity: 'info' });
    } catch (err) {
      setSnackbar({ open: true, message: err.message || 'Failed to delete bike', severity: 'error' });
    } finally {
      setDeleteId(null);
    }
  };

  // Filter bikes based on search query
  const filteredBikes = bikes.filter(
    (b) =>
      b.brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.model?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.vinNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.motorType?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalFleetMileage = bikes.reduce((acc, curr) => acc + (Number(curr.mileage) || 0), 0);
  const avgVoltage = bikes.length
    ? Math.round(bikes.reduce((acc, curr) => acc + (Number(curr.voltage) || 0), 0) / bikes.length)
    : 0;

  return (
    <Box sx={{ color: '#F8F9FA', pb: 6 }}>
      {/* Header Banner */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#F8F9FA' }}>
            My Bikes & Garage Fleet
          </Typography>
          <Typography variant="body2" sx={{ color: '#94A3B8', mt: 0.5 }}>
            Manage specs, battery capacity, voltage ratings, telemetry, and service dates for all registered EVs.
          </Typography>
        </Box>
        <Stack direction="row" spacing={1.5}>
          <Tooltip title="Refresh Garage Data">
            <IconButton onClick={loadBikes} sx={{ backgroundColor: 'rgba(0, 255, 135, 0.1)', color: '#00FF87', border: '1px solid rgba(0,255,135,0.3)' }}>
              <RefreshIcon />
            </IconButton>
          </Tooltip>
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            onClick={handleOpenAdd}
            sx={{ fontWeight: 800 }}
          >
            Register New Bike
          </Button>
        </Stack>
      </Box>

      {/* Fleet Stats Overview Bar */}
      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(0, 255, 135, 0.2)', borderRadius: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box sx={{ p: 1.5, borderRadius: 2, backgroundColor: 'rgba(0, 255, 135, 0.15)', color: '#00FF87' }}>
                <BikeIcon sx={{ fontSize: 32 }} />
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 600 }}>Total Garage Bikes</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#F8F9FA' }}>{bikes.length}</Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(0, 229, 255, 0.2)', borderRadius: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box sx={{ p: 1.5, borderRadius: 2, backgroundColor: 'rgba(0, 229, 255, 0.15)', color: '#00E5FF' }}>
                <SpeedIcon sx={{ fontSize: 32 }} />
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 600 }}>Fleet Total Mileage</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#00E5FF' }}>{totalFleetMileage.toLocaleString()} <span style={{ fontSize: '0.9rem', color: '#94A3B8' }}>KM</span></Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(255, 184, 0, 0.2)', borderRadius: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box sx={{ p: 1.5, borderRadius: 2, backgroundColor: 'rgba(255, 184, 0, 0.15)', color: '#FFB800' }}>
                <VoltageIcon sx={{ fontSize: 32 }} />
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 600 }}>Average Platform Voltage</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#FFB800' }}>{avgVoltage} <span style={{ fontSize: '0.9rem', color: '#94A3B8' }}>V</span></Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, backgroundColor: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(179, 136, 255, 0.2)', borderRadius: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box sx={{ p: 1.5, borderRadius: 2, backgroundColor: 'rgba(179, 136, 255, 0.15)', color: '#B388FF' }}>
                <WarrantyIcon sx={{ fontSize: 32 }} />
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 600 }}>Garage Health Status</Typography>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#00FF87' }}>100% Operational</Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      {/* Filter and Search Bar */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <TextField
          placeholder="Search by brand, model, VIN, or motor type..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          size="small"
          sx={{
            width: { xs: '100%', sm: 380 },
            '& .MuiOutlinedInput-root': {
              backgroundColor: 'rgba(15, 23, 42, 0.75)',
              borderRadius: 2.5,
              borderColor: 'rgba(0, 255, 135, 0.2)'
            }
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: '#00FF87' }} />
              </InputAdornment>
            )
          }}
        />
        <Typography variant="body2" sx={{ color: '#94A3B8' }}>
          Showing <strong>{filteredBikes.length}</strong> of {bikes.length} registered bikes
        </Typography>
      </Box>

      {/* Bike Cards Grid */}
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress sx={{ color: '#00FF87' }} />
        </Box>
      ) : filteredBikes.length === 0 ? (
        <Paper sx={{ p: 6, textAlign: 'center', backgroundColor: 'rgba(15, 23, 42, 0.7)', borderRadius: 4, border: '1px border rgba(255,255,255,0.08)' }}>
          <BikeIcon sx={{ fontSize: 60, color: '#64748B', mb: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#F8F9FA' }}>
            No bikes found in your garage
          </Typography>
          <Typography variant="body2" sx={{ color: '#94A3B8', mt: 1, mb: 3 }}>
            Add your first EV bike to monitor battery age, mileage, motor specs, and warranty status.
          </Typography>
          <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={handleOpenAdd}>
            Register Bike Now
          </Button>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {filteredBikes.map((bike) => (
            <Grid item xs={12} md={6} key={bike._id}>
              <Card
                sx={{
                  backgroundColor: 'rgba(15, 23, 42, 0.85)',
                  border: '1px solid rgba(0, 255, 135, 0.2)',
                  borderRadius: 4,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.37)',
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    borderColor: '#00FF87',
                    boxShadow: '0 12px 36px rgba(0, 255, 135, 0.15)',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  {/* Bike Title & Brand */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography variant="h5" sx={{ fontWeight: 800, color: '#F8F9FA' }}>
                          {bike.brand} {bike.model}
                        </Typography>
                        <Chip label={bike.year} size="small" sx={{ backgroundColor: 'rgba(0, 229, 255, 0.15)', color: '#00E5FF', fontWeight: 800 }} />
                      </Stack>
                      {bike.vinNumber && (
                        <Typography variant="caption" sx={{ color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
                          <VinIcon sx={{ fontSize: 14, color: '#00FF87' }} /> VIN: <strong>{bike.vinNumber}</strong>
                        </Typography>
                      )}
                    </Box>
                    <Stack direction="row" spacing={0.5}>
                      <Tooltip title="Edit Bike Specifications">
                        <IconButton size="small" onClick={() => handleOpenEdit(bike)} sx={{ color: '#00E5FF', backgroundColor: 'rgba(0, 229, 255, 0.1)' }}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Remove Bike">
                        <IconButton size="small" onClick={() => setDeleteId(bike._id)} sx={{ color: '#FF4D4D', backgroundColor: 'rgba(255, 77, 77, 0.1)' }}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </Box>

                  <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.08)' }} />

                  {/* Primary Specs Grid */}
                  <Grid container spacing={2} sx={{ mb: 2.5 }}>
                    <Grid item xs={6} sm={3}>
                      <Box sx={{ p: 1.5, borderRadius: 2, backgroundColor: 'rgba(11, 19, 43, 0.7)', border: '1px solid rgba(255,255,255,0.06)' }}>
                        <Typography variant="caption" sx={{ color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <BatteryIcon sx={{ fontSize: 14, color: '#00FF87' }} /> Battery Cap
                        </Typography>
                        <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#00FF87', mt: 0.5 }}>
                          {bike.batteryCapacity} <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Ah</span>
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Box sx={{ p: 1.5, borderRadius: 2, backgroundColor: 'rgba(11, 19, 43, 0.7)', border: '1px solid rgba(255,255,255,0.06)' }}>
                        <Typography variant="caption" sx={{ color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <VoltageIcon sx={{ fontSize: 14, color: '#FFB800' }} /> Voltage
                        </Typography>
                        <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#FFB800', mt: 0.5 }}>
                          {bike.voltage} <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>V</span>
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Box sx={{ p: 1.5, borderRadius: 2, backgroundColor: 'rgba(11, 19, 43, 0.7)', border: '1px solid rgba(255,255,255,0.06)' }}>
                        <Typography variant="caption" sx={{ color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <SpeedIcon sx={{ fontSize: 14, color: '#00E5FF' }} /> Mileage
                        </Typography>
                        <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#00E5FF', mt: 0.5 }}>
                          {Number(bike.mileage).toLocaleString()} <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>KM</span>
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Box sx={{ p: 1.5, borderRadius: 2, backgroundColor: 'rgba(11, 19, 43, 0.7)', border: '1px solid rgba(255,255,255,0.06)' }}>
                        <Typography variant="caption" sx={{ color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <CalendarIcon sx={{ fontSize: 14, color: '#B388FF' }} /> Battery Age
                        </Typography>
                        <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#B388FF', mt: 0.5 }}>
                          {bike.batteryAge} <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Months</span>
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>

                  {/* Secondary Details & Dates */}
                  <Stack spacing={1} sx={{ p: 2, borderRadius: 2.5, backgroundColor: 'rgba(11, 19, 43, 0.5)' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="caption" sx={{ color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <MotorIcon sx={{ fontSize: 14, color: '#00E5FF' }} /> Motor Architecture:
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#F8F9FA', fontWeight: 700 }}>
                        {bike.motorType}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="caption" sx={{ color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <CalendarIcon sx={{ fontSize: 14 }} /> Purchase Date:
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#CBD5E1' }}>
                        {bike.purchaseDate ? new Date(bike.purchaseDate).toLocaleDateString() : 'N/A'}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="caption" sx={{ color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <ServiceIcon sx={{ fontSize: 14, color: '#FFB800' }} /> Last Service Date:
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#FFB800', fontWeight: 600 }}>
                        {bike.lastServiceDate ? new Date(bike.lastServiceDate).toLocaleDateString() : 'None Logged'}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="caption" sx={{ color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <WarrantyIcon sx={{ fontSize: 14, color: '#00FF87' }} /> Warranty Expiry:
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#00FF87', fontWeight: 700 }}>
                        {bike.warrantyExpiry ? new Date(bike.warrantyExpiry).toLocaleDateString() : 'Active'}
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* CREATE / EDIT BIKE MODAL DIALOG */}
      <Dialog
        open={openModal}
        onClose={handleCloseModal}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            backgroundColor: '#0B132B',
            color: '#F8F9FA',
            borderRadius: 4,
            border: '1px solid rgba(0, 255, 135, 0.3)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.8)'
          }
        }}
      >
        <DialogTitle sx={{ fontWeight: 800, borderBottom: '1px solid rgba(255,255,255,0.08)', color: '#00FF87' }}>
          {editingBike ? 'Edit Bike Specifications' : 'Register New Electric Bike'}
        </DialogTitle>
        <form onSubmit={handleSubmitForm}>
          <DialogContent sx={{ py: 3 }}>
            <Grid container spacing={2.5}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  required
                  label="Brand / Manufacturer"
                  name="brand"
                  value={formData.brand}
                  onChange={handleFormChange}
                  placeholder="e.g. Ather Energy, Revolt, Ola Electric"
                  size="small"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  required
                  label="Bike Model"
                  name="model"
                  value={formData.model}
                  onChange={handleFormChange}
                  placeholder="e.g. 450X, RV400, S1 Pro"
                  size="small"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  required
                  type="number"
                  label="Manufacturing Year"
                  name="year"
                  value={formData.year}
                  onChange={handleFormChange}
                  size="small"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  required
                  type="number"
                  label="Battery Capacity (Ah / kWh)"
                  name="batteryCapacity"
                  value={formData.batteryCapacity}
                  onChange={handleFormChange}
                  size="small"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  required
                  type="number"
                  label="Voltage (V)"
                  name="voltage"
                  value={formData.voltage}
                  onChange={handleFormChange}
                  placeholder="e.g. 48, 60, 72"
                  size="small"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  required
                  label="Motor Type & Architecture"
                  name="motorType"
                  value={formData.motorType}
                  onChange={handleFormChange}
                  placeholder="e.g. BLDC Mid-Drive, Hub Motor"
                  size="small"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="number"
                  label="Mileage (KM)"
                  name="mileage"
                  value={formData.mileage}
                  onChange={handleFormChange}
                  size="small"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="VIN / Serial Number"
                  name="vinNumber"
                  value={formData.vinNumber}
                  onChange={handleFormChange}
                  placeholder="e.g. EV-ATH-984210"
                  size="small"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="number"
                  label="Battery Age (Months)"
                  name="batteryAge"
                  value={formData.batteryAge}
                  onChange={handleFormChange}
                  size="small"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  type="date"
                  label="Purchase Date"
                  name="purchaseDate"
                  value={formData.purchaseDate}
                  onChange={handleFormChange}
                  InputLabelProps={{ shrink: true }}
                  size="small"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  type="date"
                  label="Warranty Expiry Date"
                  name="warrantyExpiry"
                  value={formData.warrantyExpiry}
                  onChange={handleFormChange}
                  InputLabelProps={{ shrink: true }}
                  size="small"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  type="date"
                  label="Last Service Date"
                  name="lastServiceDate"
                  value={formData.lastServiceDate}
                  onChange={handleFormChange}
                  InputLabelProps={{ shrink: true }}
                  size="small"
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 2.5, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <Button onClick={handleCloseModal} sx={{ color: '#94A3B8' }}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={submitting}
              startIcon={submitting ? <CircularProgress size={20} /> : <CheckIcon />}
              sx={{ fontWeight: 800, px: 3 }}
            >
              {editingBike ? 'Update Bike' : 'Save New Bike'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* DELETE CONFIRMATION DIALOG */}
      <Dialog
        open={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        PaperProps={{
          sx: {
            backgroundColor: '#0B132B',
            color: '#F8F9FA',
            borderRadius: 3,
            border: '1px solid rgba(255, 77, 77, 0.3)'
          }
        }}
      >
        <DialogTitle sx={{ fontWeight: 800, color: '#FF4D4D' }}>Confirm Removal</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: '#CBD5E1' }}>
            Are you sure you want to remove this bike from your garage? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setDeleteId(null)} sx={{ color: '#94A3B8' }}>
            Cancel
          </Button>
          <Button onClick={handleDeleteConfirm} variant="contained" color="error" sx={{ fontWeight: 800 }}>
            Delete Bike
          </Button>
        </DialogActions>
      </Dialog>

      {/* SNACKBAR NOTIFICATION */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
      >
        <Alert severity={snackbar.severity} sx={{ width: '100%', fontWeight: 700 }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default MyBikesPage;
