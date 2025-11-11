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
    FormControl,
    Grid,
    Breadcrumbs,
    Link,
    // InputLabel,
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

export default function DistrictMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [formData, setFormData] = useState({
        country_id: '',
        state_id: '',
        district_name: '',
        district_id: null
    });

    // Data states
    const [countries, setCountries] = useState([]);
    const [availableStates, setAvailableStates] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Fetch initial data
    useEffect(() => {
        fetchCountries();
        fetchDistricts();
    }, []);

    // Fetch countries
    const fetchCountries = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/country/list`);
            setCountries(response.data);
        } catch (err) {
            console.error('Error fetching countries:', err);
            setError('Failed to load countries');
        }
    };

    // Fetch states by country
    const fetchStatesByCountry = async (countryId) => {
        if (!countryId) {
            setAvailableStates([]);
            return;
        }
        
        try {
            const response = await axios.get(`${API_BASE_URL}/state/list`);
            // Filter states by country_id
            const filteredStates = response.data.filter(
                state => state.country_id === countryId
            );
            setAvailableStates(filteredStates);
        } catch (err) {
            console.error('Error fetching states:', err);
            setError('Failed to load states');
            setAvailableStates([]);
        }
    };

    // Fetch all districts
    const fetchDistricts = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await axios.get(`${API_BASE_URL}/district/list`);
            setDistricts(response.data);
        } catch (err) {
            console.error('Error fetching districts:', err);
            setError('Failed to load districts');
        } finally {
            setLoading(false);
        }
    };

    // Handle form field changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });

        // When country changes, fetch states and reset state selection
        if (name === 'country_id') {
            setFormData(prev => ({ ...prev, state_id: '' }));
            fetchStatesByCountry(value);
        }
    };

    // Handle save/update
    const handleSave = async () => {
        // Validation
        if (!formData.country_id || !formData.state_id || !formData.district_name.trim()) {
            setError('Please fill all fields');
            return;
        }

        setLoading(true);
        setError('');
        setSuccess('');

        try {
            if (formData.district_id) {
                // Update existing district
                await axios.post(
                    `${API_BASE_URL}/district/update/${formData.district_id}`,
                    {
                        district_name: formData.district_name,
                        state_id: formData.state_id,
                        country_id: formData.country_id,
                    }
                );
                setSuccess('District updated successfully');
            } else {
                // Add new district
                await axios.post(`${API_BASE_URL}/district/addDistrict`, {
                    district_name: formData.district_name,
                    state_id: formData.state_id,
                    country_id: formData.country_id,
                    created_id: 1, // Replace with actual logged-in user ID
                });
                setSuccess('District added successfully');
            }

            handleCancel();
            fetchDistricts();
        } catch (err) {
            console.error('Error saving district:', err);
            setError(err.response?.data?.message || 'Failed to save district');
        } finally {
            setLoading(false);
        }
    };

    // Handle cancel
    const handleCancel = () => {
        setFormData({
            country_id: '',
            state_id: '',
            district_name: '',
            district_id: null
        });
        setAvailableStates([]);
        setError('');
        setSuccess('');
    };

    // Handle edit
    const handleEdit = async (district) => {
        try {
            // Fetch states for the selected country
            await fetchStatesByCountry(district.country_id);
            
            // Fetch fresh data from server
            const response = await axios.get(`${API_BASE_URL}/district/${district.district_id}`);
            
            setFormData({
                country_id: response.data.country_id,
                state_id: response.data.state_id,
                district_name: response.data.district_name,
                district_id: response.data.district_id,
            });
            setError('');
            setSuccess('');
        } catch (err) {
            console.error('Error loading district:', err);
            setError('Failed to load district details');
        }
    };

    // Handle delete
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this district?')) {
            return;
        }

        setLoading(true);
        setError('');
        setSuccess('');

        try {
            await axios.delete(`${API_BASE_URL}/district/delete/${id}`);
            setSuccess('District deleted successfully');
            fetchDistricts();
        } catch (err) {
            console.error('Error deleting district:', err);
            setError(err.response?.data?.message || 'Failed to delete district');
        } finally {
            setLoading(false);
        }
    };

    // Filter data for the table based on search query
    const filteredDistricts = districts.filter((district) =>
        district.district_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        district.state_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        district.country_name?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
            {/* Breadcrumbs */}
            <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 2 }}>
                <Link
                    component="button"
                    variant="body1"
                    onClick={onBack}
                    sx={{
                        color: 'primary.main',
                        textDecoration: 'none',
                        '&:hover': { textDecoration: 'underline' },
                    }}
                >
                    Home
                </Link>
                <Link
                    component="button"
                    variant="body1"
                    onClick={onBack}
                    sx={{
                        color: 'primary.main',
                        textDecoration: 'none',
                        '&:hover': { textDecoration: 'underline' },
                    }}
                >
                    Master
                </Link>
                <Typography color="text.primary">District</Typography>
            </Breadcrumbs>

            {/* Page Title */}
            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                District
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
                        {/* Country Dropdown */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Typography sx={{ minWidth: 150, fontWeight: 500 }}>
                                    Country
                                </Typography>
                                <FormControl fullWidth size="small">
                                    <Select
                                        name="country_id"
                                        value={formData.country_id}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                        disabled={loading}
                                    >
                                        <MenuItem value="" disabled>
                                            Select country
                                        </MenuItem>
                                        {countries.map((country) => (
                                            <MenuItem key={country.country_id} value={country.country_id}>
                                                {country.country_name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Box>
                        </Grid>

                        {/* State Dropdown */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Typography sx={{ minWidth: 150, fontWeight: 500 }}>
                                    State
                                </Typography>
                                <FormControl fullWidth size="small" disabled={!formData.country_id || loading}>
                                    <Select
                                        name="state_id"
                                        value={formData.state_id}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled>
                                            Select state
                                        </MenuItem>
                                        {availableStates.map((state) => (
                                            <MenuItem key={state.state_id} value={state.state_id}>
                                                {state.state_name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Box>
                        </Grid>

                        {/* District Name */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Typography sx={{ minWidth: 150, fontWeight: 500 }}>
                                    District
                                </Typography>
                                <TextField
                                    fullWidth
                                    name="district_name"
                                    placeholder="District name"
                                    value={formData.district_name}
                                    onChange={handleChange}
                                    size="small"
                                    disabled={loading}
                                />
                            </Box>
                        </Grid>

                        {/* Action Buttons */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', gap: 2 }}>
                                <Button
                                    variant="contained"
                                    startIcon={loading ? <CircularProgress size={20} /> : <Save />}
                                    onClick={handleSave}
                                    disabled={loading}
                                    sx={{
                                        bgcolor: '#7c4dff',
                                        '&:hover': { bgcolor: '#651fff' },
                                        textTransform: 'none',
                                        px: 3,
                                    }}
                                >
                                    {formData.district_id ? 'Update' : 'Save'}
                                </Button>
                                <Button
                                    variant="contained"
                                    startIcon={<Cancel />}
                                    onClick={handleCancel}
                                    disabled={loading}
                                    sx={{
                                        bgcolor: '#616161',
                                        '&:hover': { bgcolor: '#424242' },
                                        textTransform: 'none',
                                        px: 3,
                                    }}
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
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            mb: 2,
                            flexWrap: 'wrap',
                            gap: 2,
                        }}
                    >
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
                                        <TableCell
                                            sx={{
                                                fontWeight: 600,
                                                bgcolor: '#f5f5f5',
                                                borderBottom: '2px solid #e0e0e0',
                                            }}
                                        >
                                            District Name
                                        </TableCell>
                                        <TableCell
                                            sx={{
                                                fontWeight: 600,
                                                bgcolor: '#f5f5f5',
                                                borderBottom: '2px solid #e0e0e0',
                                            }}
                                        >
                                            State Name
                                        </TableCell>
                                        <TableCell
                                            sx={{
                                                fontWeight: 600,
                                                bgcolor: '#f5f5f5',
                                                borderBottom: '2px solid #e0e0e0',
                                            }}
                                        >
                                            Country Name
                                        </TableCell>
                                        <TableCell
                                            sx={{
                                                fontWeight: 600,
                                                bgcolor: '#f5f5f5',
                                                borderBottom: '2px solid #e0e0e0',
                                                textAlign: 'center',
                                            }}
                                        >
                                            Edit
                                        </TableCell>
                                        <TableCell
                                            sx={{
                                                fontWeight: 600,
                                                bgcolor: '#f5f5f5',
                                                borderBottom: '2px solid #e0e0e0',
                                                textAlign: 'center',
                                            }}
                                        >
                                            Delete
                                        </TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {filteredDistricts
                                        .slice(0, entriesPerPage)
                                        .map((district) => (
                                            <TableRow key={district.district_id} hover>
                                                <TableCell>{district.district_name}</TableCell>
                                                <TableCell>{district.state_name || '-'}</TableCell>
                                                <TableCell>{district.country_name || '-'}</TableCell>
                                                <TableCell align="center">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => handleEdit(district)}
                                                        disabled={loading}
                                                        sx={{
                                                            bgcolor: '#FFA726',
                                                            color: 'white',
                                                            '&:hover': { bgcolor: '#FB8C00' },
                                                            width: 32,
                                                            height: 32,
                                                        }}
                                                    >
                                                        <Edit fontSize="small" />
                                                    </IconButton>
                                                </TableCell>
                                                <TableCell align="center">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => handleDelete(district.district_id)}
                                                        disabled={loading}
                                                        sx={{
                                                            bgcolor: '#EF5350',
                                                            color: 'white',
                                                            '&:hover': { bgcolor: '#E53935' },
                                                            width: 32,
                                                            height: 32,
                                                        }}
                                                    >
                                                        <Delete fontSize="small" />
                                                    </IconButton>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    {filteredDistricts.length === 0 && !loading && (
                                        <TableRow>
                                            <TableCell colSpan={5} align="center">
                                                No districts found.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    )}

                    {/* Table Footer Info */}
                    <Box sx={{ mt: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                            Showing 1 to {Math.min(entriesPerPage, filteredDistricts.length)} of{' '}
                            {filteredDistricts.length} entries
                        </Typography>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}