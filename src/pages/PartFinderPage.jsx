import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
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
  CircularProgress,
  Paper,
  Rating,
  Divider
} from '@mui/material';
import {
  Build as PartIcon,
  Search as SearchIcon,
  ShoppingCart as CartIcon,
  Psychology as AiIcon,
  FlashOn as VoltageIcon,
  Verified as BrandIcon,
  CheckCircle as CheckIcon,
  Tune as TuneIcon
} from '@mui/icons-material';
import { semanticPartSearchApi } from '../api/aiApi';

const PartFinderPage = () => {
  const [searchQuery, setSearchQuery] = useState('48V Lithium battery pack for Bosch motor');
  const [loading, setLoading] = useState(false);
  const [parts, setParts] = useState([]);
  const [selectedPart, setSelectedPart] = useState(null);
  const [orderModal, setOrderModal] = useState(false);

  const initialPresetParts = [
    {
      id: 'PRT-48V-BAT',
      name: 'VoltFix 48V 17.5Ah High-Power Lithium Battery Pack',
      brand: 'VoltFix',
      voltage: '48V',
      compatibility: 'VoltFix Alpha, Super73 S2, Bosch Mid-Drive Systems',
      price: '$380',
      description: 'High-capacity 14S Li-ion battery pack with integrated 50A CAN-bus BMS, active thermal monitoring, and quick-release frame lock.',
      image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop',
      matchScore: 98,
      compatibilityNote: 'Perfect 48V match for Bosch mid-drive power delivery with CAN-bus telemetry.'
    },
    {
      id: 'PRT-BOSCH-CX',
      name: 'Bosch Performance Line CX Gen 4 Motor Assembly',
      brand: 'Bosch',
      voltage: '36V - 48V',
      compatibility: 'Bosch Performance CX, Specialized Turbo Levo',
      price: '$650',
      description: '85 Nm peak torque electric motor drive unit with magnesium casing, sealed bearings, and thermal cutout sensors.',
      image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600&auto=format&fit=crop',
      matchScore: 92,
      compatibilityNote: 'OEM replacement motor unit for high-torque hill climbing.'
    },
    {
      id: 'PRT-14S-BMS',
      name: 'Smart 14S 60A Active Balancing BMS Module',
      brand: 'VoltFix',
      voltage: '48V / 52V',
      compatibility: 'VoltFix Alpha, Universal 14S Lithium E-Bike Batteries',
      price: '$120',
      description: 'Bluetooth & CAN bus smart BMS featuring active 1.2A cell balancing, UART telemetry interface, and 6x NTC thermal probe array.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop',
      matchScore: 89,
      compatibilityNote: 'Essential BMS protection board for 48V series battery packs.'
    },
    {
      id: 'PRT-BAFANG-MCU',
      name: 'Bafang BBSHD 1000W Sine Wave Motor Controller',
      brand: 'Bafang',
      voltage: '48V - 52V',
      compatibility: 'Bafang BBSHD 1000W, Specialized e-Bikes',
      price: '$175',
      description: '30A 12-MOSFET sine-wave motor controller engineered for smooth throttle response and regenerative braking.',
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop',
      matchScore: 85,
      compatibilityNote: 'High current motor controller compatible with 48V-52V battery packs.'
    },
    {
      id: 'PRT-SHIMANO-504',
      name: 'Shimano STEPS BT-E8010 504Wh Frame Battery',
      brand: 'Shimano',
      voltage: '36V',
      compatibility: 'Shimano STEPS E8000, E7000, EP8',
      price: '$520',
      description: 'High-durability frame-mounted 504Wh battery pack engineered for 1000 full charge cycle lifespan.',
      image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&auto=format&fit=crop',
      matchScore: 81,
      compatibilityNote: 'Alternative high-efficiency frame battery pack.'
    }
  ];

  useEffect(() => {
    setParts(initialPresetParts);
  }, []);

  const handleSearch = async (e, queryOverride) => {
    if (e && e.preventDefault) e.preventDefault();
    const query = queryOverride !== undefined ? queryOverride : searchQuery;
    if (!query || !query.trim()) return;

    setLoading(true);
    try {
      const response = await semanticPartSearchApi(query);
      const partsList = Array.isArray(response?.data)
        ? response.data
        : (Array.isArray(response?.data?.data)
          ? response.data.data
          : (Array.isArray(response) ? response : []));
      if (partsList.length > 0) {
        setParts(partsList);
      }
    } catch (err) {
      console.error('[Semantic Part Search UI Error]:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOrder = (part) => {
    setSelectedPart(part);
    setOrderModal(true);
  };

  const presetQueries = [
    '48V 17.5Ah Lithium battery pack for Bosch motor',
    '85 Nm high-torque BLDC mid-drive motor',
    'Smart 14S BMS with CAN bus active balancing',
    'Sine wave motor controller 48V-52V'
  ];

  return (
    <Box sx={{ color: '#F8F9FA', pb: 6 }}>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#F8F9FA', display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <AiIcon sx={{ color: '#00E5FF', fontSize: 36 }} />
          AI Semantic Part Finder
        </Typography>
        <Typography variant="body1" sx={{ color: '#94A3B8', mt: 0.5 }}>
          Describe your required e-bike component in natural language. VoltFix AI matches exact electrical voltage, motor brand, and model compatibility.
        </Typography>
      </Box>

      {/* Semantic Search Input Card */}
      <Card sx={{ p: 1, mb: 4, backgroundColor: 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(12px)', border: '1px solid rgba(0, 229, 255, 0.25)' }}>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#00E5FF', mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <TuneIcon /> Describe Required Part & Specifications
          </Typography>

          <form onSubmit={handleSearch}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={9}>
                <TextField
                  fullWidth
                  placeholder="Describe your part (e.g. 48V 17.5Ah battery pack for Bosch motor, 1000W controller)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon sx={{ color: '#00FF87' }} />
                      </InputAdornment>
                    )
                  }}
                  sx={{ input: { color: '#FFF' }, fieldset: { borderColor: 'rgba(255,255,255,0.15)' } }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <AiIcon />}
                  sx={{
                    py: 1.5,
                    fontWeight: 800,
                    fontSize: '0.95rem',
                    background: 'linear-gradient(135deg, #00E5FF 0%, #00FF87 100%)',
                    color: '#0B132B',
                    '&:hover': { background: 'linear-gradient(135deg, #00C8E0 0%, #00E676 100%)' }
                  }}
                >
                  {loading ? 'Finding Parts...' : 'Find Compatible Parts'}
                </Button>
              </Grid>
            </Grid>
          </form>

          {/* Quick Preset Queries */}
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 2, flexWrap: 'wrap', gap: 1 }}>
            <Typography variant="caption" sx={{ color: '#94A3B8', mr: 1 }}>Preset Descriptions:</Typography>
            {presetQueries.map((q, idx) => (
              <Chip
                key={idx}
                label={q}
                onClick={() => { setSearchQuery(q); handleSearch(null, q); }}
                sx={{ cursor: 'pointer', fontWeight: 600, backgroundColor: 'rgba(255,255,255,0.06)', color: '#CBD5E1', '&:hover': { backgroundColor: 'rgba(0,229,255,0.15)' } }}
                size="small"
              />
            ))}
          </Stack>
        </CardContent>
      </Card>

      {/* Semantic Results Count */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" sx={{ fontWeight: 800, color: '#F8F9FA' }}>
          Matched Compatible Parts ({parts.length})
        </Typography>
        <Chip label="AI Semantic Rank Verified" color="success" size="small" sx={{ fontWeight: 800 }} />
      </Box>

      {/* Parts Cards Grid - Displays: Image, Name, Brand, Voltage, Compatibility, Price, Description */}
      <Grid container spacing={3.5}>
        {parts.map((part, index) => (
          <Grid item xs={12} md={6} lg={4} key={part.id || index}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: 'rgba(15, 23, 42, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: 3,
                overflow: 'hidden',
                transition: 'transform 0.2s ease, border-color 0.2s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  borderColor: 'rgba(0, 229, 255, 0.4)'
                }
              }}
            >
              {/* 1. IMAGE */}
              <Box sx={{ position: 'relative', height: 200, width: '100%', backgroundColor: '#0B132B' }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={part.image || 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop'}
                  alt={part.name}
                  sx={{ objectFit: 'cover' }}
                />
                <Box sx={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 1 }}>
                  {/* 3. BRAND CHIP */}
                  <Chip
                    icon={<BrandIcon sx={{ fontSize: '14px !important', color: '#060A17 !important' }} />}
                    label={part.brand}
                    sx={{ backgroundColor: '#00FF87', color: '#060A17', fontWeight: 900 }}
                    size="small"
                  />
                  {/* 4. VOLTAGE CHIP */}
                  <Chip
                    icon={<VoltageIcon sx={{ fontSize: '14px !important', color: '#FFF !important' }} />}
                    label={part.voltage}
                    sx={{ backgroundColor: '#00E5FF', color: '#060A17', fontWeight: 900 }}
                    size="small"
                  />
                </Box>
              </Box>

              <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2.5 }}>
                {/* 2. NAME */}
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#F8F9FA', mb: 1, fontSize: '1.1rem', lineHeight: 1.3 }}>
                  {part.name}
                </Typography>

                {/* 7. DESCRIPTION */}
                <Typography variant="body2" sx={{ color: '#94A3B8', mb: 2, flexGrow: 1, lineHeight: 1.5 }}>
                  {part.description}
                </Typography>

                {/* 5. COMPATIBILITY BOX */}
                <Paper sx={{ p: 1.5, mb: 2.5, backgroundColor: 'rgba(11, 19, 43, 0.7)', borderRadius: 2, borderLeft: '3px solid #00E5FF' }}>
                  <Typography variant="caption" sx={{ color: '#00E5FF', fontWeight: 800, display: 'block', mb: 0.5 }}>
                    VERIFIED COMPATIBILITY:
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#E2E8F0', fontWeight: 600, fontSize: '0.85rem' }}>
                    {part.compatibility}
                  </Typography>
                </Paper>

                {part.compatibilityNote && (
                  <Typography variant="caption" sx={{ color: '#00FF87', mb: 2, display: 'block', fontStyle: 'italic' }}>
                    💡 AI Note: {part.compatibilityNote}
                  </Typography>
                )}

                <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', mb: 2 }} />

                {/* 6. PRICE & ACTION BUTTON */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 700, display: 'block' }}>
                      OEM PRICE
                    </Typography>
                    <Typography variant="h5" sx={{ color: '#00FF87', fontWeight: 900 }}>
                      {typeof part.price === 'number' ? `$${part.price}` : part.price}
                    </Typography>
                  </Box>

                  <Button
                    variant="contained"
                    size="small"
                    startIcon={<CartIcon />}
                    onClick={() => handleOrder(part)}
                    sx={{
                      fontWeight: 800,
                      backgroundColor: 'rgba(0, 229, 255, 0.15)',
                      color: '#00E5FF',
                      border: '1px solid #00E5FF',
                      '&:hover': { backgroundColor: '#00E5FF', color: '#0B132B' }
                    }}
                  >
                    Inquire Order
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Order Inquiry Modal */}
      {selectedPart && (
        <Dialog
          open={orderModal}
          onClose={() => setOrderModal(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{ sx: { backgroundColor: '#0B132B', border: '1px solid #00E5FF', borderRadius: 3 } }}
        >
          <DialogTitle sx={{ color: '#F8F9FA', fontWeight: 800, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            Part Inquiry: {selectedPart.name}
          </DialogTitle>
          <DialogContent sx={{ py: 3 }}>
            <Stack spacing={2}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <img src={selectedPart.image} alt={selectedPart.name} style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8 }} />
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#00FF87' }}>
                    Price: {typeof selectedPart.price === 'number' ? `$${selectedPart.price}` : selectedPart.price}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#00E5FF', display: 'block' }}>
                    Brand: {selectedPart.brand} • Voltage: {selectedPart.voltage}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#94A3B8' }}>
                    Fits: {selectedPart.compatibility}
                  </Typography>
                </Box>
              </Box>
              <TextField fullWidth label="Service Workshop / Delivery Address" margin="dense" size="small" />
              <TextField fullWidth label="Technician Contact Phone Number" margin="dense" size="small" />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 2, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <Button onClick={() => setOrderModal(false)} sx={{ color: '#94A3B8' }}>Cancel</Button>
            <Button
              variant="contained"
              onClick={() => { alert(`Order request submitted for ${selectedPart.name}!`); setOrderModal(false); }}
              sx={{ backgroundColor: '#00FF87', color: '#060A17', fontWeight: 800 }}
            >
              Submit Order Request
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </Box>
  );
};

export default PartFinderPage;
