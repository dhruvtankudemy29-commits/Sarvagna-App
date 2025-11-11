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
    Paper,
    FormControl,
    Alert,
    CircularProgress,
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

export default function CityMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [formData, setFormData] = useState({
        country_id: '',
        state_id: '',
        district_id: '',
        taluka_id: '',
        city_name: '',
        city_id: null
    });

    // Data states
    const [countries, setCountries] = useState([]);
    const [availableStates, setAvailableStates] = useState([]);
    const [availableDistricts, setAvailableDistricts] = useState([]);
    const [availableTalukas, setAvailableTalukas] = useState([]);
    const [cities, setCities] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Fetch initial data
    useEffect(() => {
        fetchCountries();
        fetchCities();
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
            const filteredStates = response.data.filter(
                (state) => state.country_id === countryId
            );
            setAvailableStates(filteredStates);
        } catch (err) {
            console.error('Error fetching states:', err);
            setError('Failed to load states');
            setAvailableStates([]);
        }
    };

    // Fetch districts by state
    const fetchDistrictsByState = async (stateId) => {
        if (!stateId) {
            setAvailableDistricts([]);
            return;
        }

        try {
            const response = await axios.get(`${API_BASE_URL}/district/list`);
            const filteredDistricts = response.data.filter(
                (district) => district.state_id === stateId
            );
            setAvailableDistricts(filteredDistricts);
        } catch (err) {
            console.error('Error fetching districts:', err);
            setError('Failed to load districts');
            setAvailableDistricts([]);
        }
    };

    // Fetch talukas by district
    const fetchTalukasByDistrict = async (districtId) => {
        if (!districtId) {
            setAvailableTalukas([]);
            return;
        }

        try {
            const response = await axios.get(`${API_BASE_URL}/taluka/list`);
            const filteredTalukas = response.data.filter(
                (taluka) => taluka.district_id === districtId
            );
            setAvailableTalukas(filteredTalukas);
        } catch (err) {
            console.error('Error fetching talukas:', err);
            setError('Failed to load talukas');
            setAvailableTalukas([]);
        }
    };

    // Fetch all cities
    const fetchCities = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await axios.get(`${API_BASE_URL}/city/list`);
            setCities(response.data);
        } catch (err) {
            console.error('Error fetching cities:', err);
            setError('Failed to load cities');
        } finally {
            setLoading(false);
        }
    };

    // Handle field change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        if (name === 'country_id') {
            setFormData((prev) => ({
                ...prev,
                state_id: '',
                district_id: '',
                taluka_id: '',
            }));
            setAvailableStates([]);
            setAvailableDistricts([]);
            setAvailableTalukas([]);
            fetchStatesByCountry(value);
        } else if (name === 'state_id') {
            setFormData((prev) => ({
                ...prev,
                district_id: '',
                taluka_id: '',
            }));
            setAvailableDistricts([]);
            setAvailableTalukas([]);
            fetchDistrictsByState(value);
        } else if (name === 'district_id') {
            setFormData((prev) => ({ ...prev, taluka_id: '' }));
            setAvailableTalukas([]);
            fetchTalukasByDistrict(value);
        }
    };

    // Save or update city
    const handleSave = async () => {
        if (
            !formData.country_id ||
            !formData.state_id ||
            !formData.district_id ||
            !formData.taluka_id ||
            !formData.city_name.trim()
        ) {
            setError('Please fill all fields');
            return;
        }

        setLoading(true);
        setError('');
        setSuccess('');

        try {
            if (formData.city_id) {
                // Update city
                await axios.post(`${API_BASE_URL}/city/update/${formData.city_id}`, {
                    city_name: formData.city_name,
                    taluka_id: formData.taluka_id,
                    district_id: formData.district_id,
                    state_id: formData.state_id,
                    country_id: formData.country_id,
                });
                setSuccess('City updated successfully');
            } else {
                // Add new city
                await axios.post(`${API_BASE_URL}/city/addCity`, {
                    city_name: formData.city_name,
                    taluka_id: formData.taluka_id,
                    district_id: formData.district_id,
                    state_id: formData.state_id,
                    country_id: formData.country_id,
                    created_id: 1,
                });
                setSuccess('City added successfully');
            }

            handleCancel();
            fetchCities();
        } catch (err) {
            console.error('Error saving city:', err);
            setError(err.response?.data?.message || 'Failed to save city');
        } finally {
            setLoading(false);
        }
    };

    // Cancel form
    const handleCancel = () => {
        setFormData({
            country_id: '',
            state_id: '',
            district_id: '',
            taluka_id: '',
            city_name: '',
            city_id: null,
        });
        setAvailableStates([]);
        setAvailableDistricts([]);
        setAvailableTalukas([]);
        setError('');
        setSuccess('');
    };

    // Edit city
    const handleEdit = async (city) => {
        try {
            await fetchStatesByCountry(city.country_id);
            await fetchDistrictsByState(city.state_id);
            await fetchTalukasByDistrict(city.district_id);

            const response = await axios.get(`${API_BASE_URL}/city/${city.city_id}`);
            setFormData({
                country_id: response.data.country_id,
                state_id: response.data.state_id,
                district_id: response.data.district_id,
                taluka_id: response.data.taluka_id,
                city_name: response.data.city_name,
                city_id: response.data.city_id,
            });
            setError('');
            setSuccess('');
        } catch (err) {
            console.error('Error loading city details:', err);
            setError('Failed to load city details');
        }
    };

    // Delete city
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this city?')) return;

        setLoading(true);
        setError('');
        setSuccess('');

        try {
            await axios.delete(`${API_BASE_URL}/city/delete/${id}`);
            setSuccess('City deleted successfully');
            fetchCities();
        } catch (err) {
            console.error('Error deleting city:', err);
            setError(err.response?.data?.message || 'Failed to delete city');
        } finally {
            setLoading(false);
        }
    };

    // Filter cities
    const filteredCities = cities.filter(
        (city) =>
            city.city_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            city.taluka_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            city.district_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            city.state_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            city.country_name?.toLowerCase().includes(searchQuery.toLowerCase())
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
                <Typography color="text.primary">City</Typography>
            </Breadcrumbs>

            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                City
            </Typography>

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

            {/* City Form */}
            <Card sx={{ mb: 3, boxShadow: 1 }}>
                <CardContent sx={{ p: 3 }}>
                    <Grid container spacing={3} alignItems="center">
                        {/* Country */}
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
                                        disabled={loading}
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled>
                                            Select country
                                        </MenuItem>
                                        {countries.map((country) => (
                                            <MenuItem
                                                key={country.country_id}
                                                value={country.country_id}
                                            >
                                                {country.country_name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Box>
                        </Grid>

                        {/* State */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Typography sx={{ minWidth: 150, fontWeight: 500 }}>
                                    State
                                </Typography>
                                <FormControl
                                    fullWidth
                                    size="small"
                                    disabled={!formData.country_id || loading}
                                >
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
                                            <MenuItem
                                                key={state.state_id}
                                                value={state.state_id}
                                            >
                                                {state.state_name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Box>
                        </Grid>

                        {/* District */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Typography sx={{ minWidth: 150, fontWeight: 500 }}>
                                    District
                                </Typography>
                                <FormControl
                                    fullWidth
                                    size="small"
                                    disabled={!formData.state_id || loading}
                                >
                                    <Select
                                        name="district_id"
                                        value={formData.district_id}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled>
                                            Select district
                                        </MenuItem>
                                        {availableDistricts.map((district) => (
                                            <MenuItem
                                                key={district.district_id}
                                                value={district.district_id}
                                            >
                                                {district.district_name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Box>
                        </Grid>

                        {/* Taluka */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Typography sx={{ minWidth: 150, fontWeight: 500 }}>
                                    Taluka
                                </Typography>
                                <FormControl
                                    fullWidth
                                    size="small"
                                    disabled={!formData.district_id || loading}
                                >
                                    <Select
                                        name="taluka_id"
                                        value={formData.taluka_id}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled>
                                            Select taluka
                                        </MenuItem>
                                        {availableTalukas.map((taluka) => (
                                            <MenuItem
                                                key={taluka.taluka_id}
                                                value={taluka.taluka_id}
                                            >
                                                {taluka.taluka_name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Box>
                        </Grid>

                        {/* City Name */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Typography sx={{ minWidth: 150, fontWeight: 500 }}>
                                    City
                                </Typography>
                                <TextField
                                    fullWidth
                                    name="city_name"
                                    placeholder="City name"
                                    value={formData.city_name}
                                    onChange={handleChange}
                                    size="small"
                                    disabled={loading}
                                />
                            </Box>
                        </Grid>

                        {/* Buttons */}
                        <Grid item xs={12}>
                            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                                <Button
                                    variant="contained"
                                    startIcon={
                                        loading ? <CircularProgress size={20} /> : <Save />
                                    }
                                    onClick={handleSave}
                                    disabled={loading}
                                    sx={{
                                        bgcolor: '#7c4dff',
                                        '&:hover': { bgcolor: '#651fff' },
                                        textTransform: 'none',
                                        px: 3,
                                    }}
                                >
                                    {formData.city_id ? 'Update' : 'Save'}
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

            {/* City Table */}
            <Card sx={{ boxShadow: 1 }}>
                <CardContent sx={{ p: 3 }}>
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
                                onChange={(e) => setEntriesPerPage(Number(e.target.value))}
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

                    {loading && (
                        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                            <CircularProgress />
                        </Box>
                    )}

                    {!loading && (
                        <TableContainer
                            component={Paper}
                            sx={{ boxShadow: 'none', border: '1px solid #e0e0e0' }}
                        >
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell sx={{ fontWeight: 600, bgcolor: '#f5f5f5' }}>
                                            City Name
                                        </TableCell>
                                        <TableCell sx={{ fontWeight: 600, bgcolor: '#f5f5f5' }}>
                                            Taluka Name
                                        </TableCell>
                                        <TableCell sx={{ fontWeight: 600, bgcolor: '#f5f5f5' }}>
                                            District Name
                                        </TableCell>
                                        <TableCell sx={{ fontWeight: 600, bgcolor: '#f5f5f5' }}>
                                            State Name
                                        </TableCell>
                                        <TableCell sx={{ fontWeight: 600, bgcolor: '#f5f5f5' }}>
                                            Country Name
                                        </TableCell>
                                        <TableCell
                                            align="center"
                                            sx={{ fontWeight: 600, bgcolor: '#f5f5f5' }}
                                        >
                                            Edit
                                        </TableCell>
                                        <TableCell
                                            align="center"
                                            sx={{ fontWeight: 600, bgcolor: '#f5f5f5' }}
                                        >
                                            Delete
                                        </TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {filteredCities
                                        .slice(0, entriesPerPage)
                                        .map((city) => (
                                            <TableRow key={city.city_id} hover>
                                                <TableCell>{city.city_name}</TableCell>
                                                <TableCell>{city.taluka_name || '-'}</TableCell>
                                                <TableCell>{city.district_name || '-'}</TableCell>
                                                <TableCell>{city.state_name || '-'}</TableCell>
                                                <TableCell>{city.country_name || '-'}</TableCell>
                                                <TableCell align="center">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => handleEdit(city)}
                                                        disabled={loading}
                                                        sx={{
                                                            bgcolor: '#FFA726',
                                                            color: 'white',
                                                            '&:hover': { bgcolor: '#FB8C00' },
                                                        }}
                                                    >
                                                        <Edit fontSize="small" />
                                                    </IconButton>
                                                </TableCell>
                                                <TableCell align="center">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => handleDelete(city.city_id)}
                                                        disabled={loading}
                                                        sx={{
                                                            bgcolor: '#EF5350',
                                                            color: 'white',
                                                            '&:hover': { bgcolor: '#E53935' },
                                                        }}
                                                    >
                                                        <Delete fontSize="small" />
                                                    </IconButton>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    {filteredCities.length === 0 && !loading && (
                                        <TableRow>
                                            <TableCell colSpan={7} align="center">
                                                No cities found.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    )}

                    <Box sx={{ mt: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                            Showing 1 to {Math.min(entriesPerPage, filteredCities.length)} of{' '}
                            {filteredCities.length} entries
                        </Typography>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}
