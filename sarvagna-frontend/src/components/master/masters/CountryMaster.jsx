import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  TextField,
  Select,
  MenuItem,
  Grid,
  Breadcrumbs,
  Link,
  Alert,
  CircularProgress,
  Paper,
} from '@mui/material';
import {
  Edit,
  Delete,
  Save,
  Cancel,
  NavigateNext,
} from '@mui/icons-material';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function CountryMaster({ onBack }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [formData, setFormData] = useState({
    country_name: '',
    country_code: '',
    currency_code: '',
    dialing_code: '',
    country_id: null
  });
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch countries on component mount
  useEffect(() => {
    fetchCountries();
  }, []);

  const fetchCountries = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(`${API_BASE_URL}/country/list`);
      setCountries(response.data);
    } catch (err) {
      console.error('Error fetching countries:', err);
      setError('Failed to load countries');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    // Validation
    if (!formData.country_name.trim()) {
      setError('Country name is required');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (formData.country_id) {
        // Update existing country
        await axios.put(
          `${API_BASE_URL}/country/update/${formData.country_id}`,
          {
            country_name: formData.country_name,
            country_code: formData.country_code,
            currency_code: formData.currency_code,
            dialing_code: formData.dialing_code
          }
        );
        setSuccess('Country updated successfully');
      } else {
        // Add new country
        await axios.post(`${API_BASE_URL}/country/addCountry`, {
          country_name: formData.country_name,
          country_code: formData.country_code,
          currency_code: formData.currency_code,
          dialing_code: formData.dialing_code,
          created_id: 1 // Replace with actual logged-in user ID
        });
        setSuccess('Country added successfully');
      }
      
      handleCancel();
      fetchCountries();
    } catch (err) {
      console.error('Error saving country:', err);
      setError(err.response?.data?.message || 'Failed to save country');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      country_name: '',
      country_code: '',
      currency_code: '',
      dialing_code: '',
      country_id: null
    });
    setError('');
    setSuccess('');
  };

  const handleEdit = async (country) => {
    try {
      // Fetch fresh data from server
      const response = await axios.get(`${API_BASE_URL}/country/${country.country_id}`);
      setFormData({
        country_name: response.data.country_name,
        country_code: response.data.country_code || '',
        currency_code: response.data.currency_code || '',
        dialing_code: response.data.dialing_code || '',
        country_id: response.data.country_id
      });
      setError('');
      setSuccess('');
    } catch (err) {
      console.error('Error loading country:', err);
      setError('Failed to load country details');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this country?')) {
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await axios.delete(`${API_BASE_URL}/country/delete/${id}`);
      setSuccess('Country deleted successfully');
      fetchCountries();
    } catch (err) {
      console.error('Error deleting country:', err);
      setError(err.response?.data?.message || 'Failed to delete country');
    } finally {
      setLoading(false);
    }
  };

  // Filter data for the table based on search query
  const filteredCountries = countries.filter((country) =>
    country.country_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
      {/* Breadcrumbs */}
      <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 2 }}>
        <Link component="button" variant="body1" onClick={onBack} sx={{ color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
          Home
        </Link>
        <Link component="button" variant="body1" onClick={onBack} sx={{ color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
          Master
        </Link>
        <Typography color="text.primary">Country</Typography>
      </Breadcrumbs>

      {/* Page Title */}
      <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
        Country
      </Typography>

      {/* Alert Messages */}
      {error && (
        <Alert severity="error" onClose={() => setError('')} sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" onClose={() => setSuccess('')} sx={{ mb: 2 }}>
          {success}
        </Alert>
      )}

      {/* Form Card */}
      <Card sx={{ mb: 3, boxShadow: 1 }}>
        <CardContent sx={{ p: 3 }}>
          <Grid container spacing={3}>
            {/* Country Name */}
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography sx={{ minWidth: 150, fontWeight: 500 }}>
                  Country
                </Typography>
                <TextField
                  fullWidth
                  name="country_name"
                  placeholder="Country name"
                  value={formData.country_name}
                  onChange={handleChange}
                  size="small"
                />
              </Box>
            </Grid>

            {/* Country Code */}
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography sx={{ minWidth: 150, fontWeight: 500 }}>
                  Country Code
                </Typography>
                <TextField
                  fullWidth
                  name="country_code"
                  placeholder="Country code"
                  value={formData.country_code}
                  onChange={handleChange}
                  size="small"
                />
              </Box>
            </Grid>

            {/* Currency Code */}
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography sx={{ minWidth: 150, fontWeight: 500 }}>
                  Currency Code
                </Typography>
                <TextField
                  fullWidth
                  name="currency_code"
                  placeholder="Currency code"
                  value={formData.currency_code}
                  onChange={handleChange}
                  size="small"
                />
              </Box>
            </Grid>

            {/* Dialing Code */}
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography sx={{ minWidth: 150, fontWeight: 500 }}>
                  Dialing Code
                </Typography>
                <TextField
                  fullWidth
                  name="dialing_code"
                  placeholder="Dialing code"
                  value={formData.dialing_code}
                  onChange={handleChange}
                  size="small"
                />
              </Box>
            </Grid>

            {/* Action Buttons */}
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  variant="contained"
                  startIcon={loading ? <CircularProgress size={20} /> : <Save />}
                  onClick={handleSave}
                  disabled={loading}
                  sx={{ bgcolor: '#7c4dff', '&:hover': { bgcolor: '#651fff' }, textTransform: 'none', px: 3 }}
                >
                  {formData.country_id ? 'Update' : 'Save'}
                </Button>
                <Button
                  variant="contained"
                  startIcon={<Cancel />}
                  onClick={handleCancel}
                  disabled={loading}
                  sx={{ bgcolor: '#616161', '&:hover': { bgcolor: '#424242' }, textTransform: 'none', px: 3 }}
                >
                  Cancel
                </Button>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Table Card */}
      <Card sx={{ boxShadow: 1 }}>
        <CardContent sx={{ p: 3 }}>
          {/* Table Controls */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="body2">Show</Typography>
              <Select
                size="small"
                value={entriesPerPage}
                onChange={(e) => setEntriesPerPage(e.target.value)}
                sx={{ minWidth: 80 }}
              >
                <MenuItem value={10}>10</MenuItem>
                <MenuItem value={25}>25</MenuItem>
                <MenuItem value={50}>50</MenuItem>
                <MenuItem value={100}>100</MenuItem>
              </Select>
              <Typography variant="body2">entries</Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="body2">Search:</Typography>
              <TextField
                size="small"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{ minWidth: 200 }}
              />
            </Box>
          </Box>

          {/* Loading State */}
          {loading && (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
              <CircularProgress />
            </Box>
          )}

          {/* Data Table */}
          {!loading && (
            <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid #e0e0e0' }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600, bgcolor: '#f5f5f5', borderBottom: '2px solid #e0e0e0' }}>
                      Country Name
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600, bgcolor: '#f5f5f5', borderBottom: '2px solid #e0e0e0' }}>
                      Country Code
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600, bgcolor: '#f5f5f5', borderBottom: '2px solid #e0e0e0' }}>
                      Currency Code
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600, bgcolor: '#f5f5f5', borderBottom: '2px solid #e0e0e0' }}>
                      Dialing Code
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600, bgcolor: '#f5f5f5', borderBottom: '2px solid #e0e0e0', textAlign: 'center' }}>
                      Edit
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600, bgcolor: '#f5f5f5', borderBottom: '2px solid #e0e0e0', textAlign: 'center' }}>
                      Delete
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredCountries
                    .slice(0, entriesPerPage)
                    .map((country) => (
                      <TableRow key={country.country_id} hover>
                        <TableCell>{country.country_name}</TableCell>
                        <TableCell>{country.country_code || '-'}</TableCell>
                        <TableCell>{country.currency_code || '-'}</TableCell>
                        <TableCell>{country.dialing_code || '-'}</TableCell>
                        <TableCell align="center">
                          <IconButton
                            size="small"
                            onClick={() => handleEdit(country)}
                            sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' }, width: 32, height: 32 }}
                          >
                            <Edit fontSize="small" />
                          </IconButton>
                        </TableCell>
                        <TableCell align="center">
                          <IconButton
                            size="small"
                            onClick={() => handleDelete(country.country_id)}
                            sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' }, width: 32, height: 32 }}
                          >
                            <Delete fontSize="small" />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  {filteredCountries.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} align="center">No countries found.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          {/* Table Footer Info */}
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Showing 1 to {Math.min(entriesPerPage, filteredCountries.length)} of {filteredCountries.length} entries
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
