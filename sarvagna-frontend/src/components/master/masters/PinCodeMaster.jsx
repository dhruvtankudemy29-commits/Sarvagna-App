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
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function PincodeMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [page, setPage] = useState(1);
    const [formData, setFormData] = useState({ pin_id: null, city_id: '', pincode: '' });
    const [pincodes, setPincodes] = useState([]);
    const [cities, setCities] = useState([]);
    const [loading, setLoading] = useState(false);
    const [userId, setUserId] = useState(null);

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        setUserId(user.id || user.user_id || 1);
        fetchCities();
        fetchPincodes();
    }, []);

    const fetchCities = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/city/list`);
            setCities(res.data || []);
        } catch (err) {
            console.error('Error fetching cities:', err);
            toast.error('Failed to load cities');
        }
    };

    const fetchPincodes = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${API_BASE_URL}/pincode/list`);
            setPincodes(res.data || []);
        } catch (err) {
            console.error('Error fetching pincodes:', err);
            toast.error('Failed to load pincodes');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        if (!formData.city_id || !formData.pincode.trim()) {
            toast.warning('Please select a city and enter a pin code');
            return;
        }

        setLoading(true);
        try {
            if (formData.pin_id) {
                await axios.post(`${API_BASE_URL}/pincode/update/${formData.pin_id}`, {
                    city_id: parseInt(formData.city_id),
                    pincode: formData.pincode,
                    updated_id: userId,
                });
                toast.success('Pin code updated successfully');
            } else {
                await axios.post(`${API_BASE_URL}/pincode/addPincode`, {
                    city_id: parseInt(formData.city_id),
                    pincode: formData.pincode,
                    created_id: userId,
                });
                toast.success('Pin code added successfully');
            }
            handleCancel();
            fetchPincodes();
        } catch (err) {
            console.error('Error saving pin code:', err);
            toast.error(err.response?.data?.message || 'Failed to save pin code');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setFormData({ pin_id: null, city_id: '', pincode: '' });
    };

    const handleEdit = async (pincode) => {
        try {
            const id = pincode.pin_id || pincode.id;
            const res = await axios.get(`${API_BASE_URL}/pincode/${id}`);
            const data = res.data;
            setFormData({
                pin_id: data.pin_id || data.id,
                city_id: data.city_id || '',
                pincode: data.pincode || data.pin_code || '',
            });
        } catch (err) {
            console.error('Error loading pin code details:', err);
            toast.error('Failed to load pin code details');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this pin code?')) return;
        setLoading(true);
        try {
            await axios.delete(`${API_BASE_URL}/pincode/delete/${id}`);
            toast.success('Pin code deleted successfully');
            fetchPincodes();
        } catch (err) {
            console.error('Error deleting pin code:', err);
            toast.error(err.response?.data?.message || 'Failed to delete pin code');
        } finally {
            setLoading(false);
        }
    };

    // const handlePageChange = (event, newPage) => {
    //     setPage(newPage);
    // };

    // Filter data for the table based on search query
    const filteredPincodes = pincodes.filter((pincode) => {
        const city = cities.find(c => c.city_id === pincode.city_id || c.id === pincode.city_id);
        const cityName = (city?.city_name || city?.name || '').toString().toLowerCase();
        const code = (pincode.pincode || pincode.pin_code || '').toString().toLowerCase();
        return cityName.includes(searchQuery.toLowerCase()) || code.includes(searchQuery.toLowerCase());
    });

    // Paginate data
    const paginatedPincodes = filteredPincodes.slice(
        (page - 1) * entriesPerPage,
        page * entriesPerPage
    );

    return (
        <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
            {/* Toast container for react-toastify notifications */}
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />

            {/* Breadcrumbs */}
            <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 2 }}>
                <Link component="button" variant="body1" onClick={onBack} sx={{ color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                    Home
                </Link>
                <Link component="button" variant="body1" onClick={onBack} sx={{ color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                    Master
                </Link>
                <Typography color="text.primary">Pin Code</Typography>
            </Breadcrumbs>

            {/* Page Title */}
            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                Pin Code
            </Typography>

            {/* Form Card */}
            <Card sx={{ mb: 3, boxShadow: 1, overflow: 'visible' }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
                    <Grid container spacing={4}>
                        {/* Left Column */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' }, mb: 2 }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 100 }, fontWeight: 500 }}>City</Typography>
                                <FormControl fullWidth size="small">
                                    <Select
                                        name="city_id"
                                        value={formData.city_id}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled><em>Select city</em></MenuItem>
                                        {cities.map((city) => (
                                            <MenuItem key={city.city_id || city.id} value={city.city_id || city.id}>
                                                {city.city_name || city.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Box>
                        </Grid>
                        
                        {/* Right Column */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' }, mb: 2 }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 100 }, fontWeight: 500 }}>Pin Code</Typography>
                                <TextField
                                    fullWidth
                                    name="pincode"
                                    placeholder="Pin Code"
                                    value={formData.pincode}
                                    onChange={handleChange}
                                    size="small"
                                    sx={{ bgcolor: 'white' }}
                                />
                            </Box>
                        </Grid>

                        {/* Action Buttons */}
                        <Grid item xs={12}>
                            <Box sx={{ display: 'flex', gap: 2, mt: { xs: 2, md: 0 } }}>
                                <Button
                                    variant="contained"
                                    startIcon={loading ? <CircularProgress size={20} /> : <Save />}
                                    onClick={handleSave}
                                    disabled={loading}
                                    sx={{ bgcolor: '#7c4dff', '&:hover': { bgcolor: '#651fff' }, textTransform: 'none', px: 3 }}
                                >
                                    {formData.pin_id ? 'Update' : 'Save'}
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
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
                    {/* Table Controls */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2">Show</Typography>
                            <Select
                                size="small"
                                value={entriesPerPage}
                                onChange={(e) => {
                                    setEntriesPerPage(Number(e.target.value));
                                    setPage(1); // Reset to first page
                                }}
                                sx={{ minWidth: 70 }}
                                MenuProps={{ disableScrollLock: true }}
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
                                variant="outlined"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                sx={{ minWidth: 200 }}
                            />
                        </Box>
                    </Box>

                    {/* Data Table */}
                    {loading ? (
                        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}><CircularProgress /></Box>
                    ) : (
                    <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid #e0e0e0' }}>
                        <Table sx={{ minWidth: 650 }} aria-label="pincode table">
                            <TableHead>
                                <TableRow sx={{ '& th': { fontWeight: 600, bgcolor: '#f5f5ff', borderBottom: '2px solid #e0e0e0', whiteSpace: 'nowrap' } }}>
                                    <TableCell>City Name</TableCell>
                                    <TableCell>Pin Code</TableCell>
                                    <TableCell align="center">Edit</TableCell>
                                    <TableCell align="center">Delete</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {paginatedPincodes
                                    .map((pincode) => {
                                        const city = cities.find(c => c.city_id === pincode.city_id || c.id === pincode.city_id);
                                        return (
                                        <TableRow key={pincode.pin_id || pincode.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                            <TableCell component="th" scope="row">{city?.city_name || city?.name || 'N/A'}</TableCell>
                                            <TableCell>{pincode.pincode || pincode.pin_code}</TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleEdit(pincode)}
                                                    disabled={loading}
                                                    sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' }, width: 32, height: 32 }}
                                                    aria-label={`Edit ${city?.city_name || city?.name} - ${pincode.pincode || pincode.pin_code}`}
                                                >
                                                    <Edit fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleDelete(pincode.pin_id || pincode.id)}
                                                    disabled={loading}
                                                    sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' }, width: 32, height: 32 }}
                                                    aria-label={`Delete ${city?.city_name || city?.name} - ${pincode.pincode || pincode.pin_code}`}
                                                >
                                                    <Delete fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                        );
                                    })}
                                {filteredPincodes.length === 0 && (
                                     <TableRow>
                                         <TableCell colSpan={4} align="center">No pin codes found.</TableCell>
                                     </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                    )}

                    {/* Table Footer Info & Pagination */}
                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                         <Typography variant="body2" color="text.secondary">
                             Showing {(page - 1) * entriesPerPage + 1} to {Math.min(page * entriesPerPage, filteredPincodes.length)} of {filteredPincodes.length} entries
                         </Typography>
                         {/* Pagination component is not in the screenshot, but added for consistency */}
                         {/* <Pagination
                            count={Math.ceil(filteredPincodes.length / entriesPerPage)}
                            page={page}
                            onChange={handlePageChange}
                            color="primary"
                            size="small"
                        /> */}
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}