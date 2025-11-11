import React, { useState, useEffect, useCallback } from 'react';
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
    InputLabel,
    Pagination,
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

// --- Placeholder Data ---
// Data removed - will fetch from API
// --- End Placeholder Data ---

export default function SpecializationMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [page, setPage] = useState(1);
    const [formData, setFormData] = useState({
        degree_id: '',
        specialization: '',
        specialization_id: null
    });
    const [specializations, setSpecializations] = useState([]);
    const [degrees, setDegrees] = useState([]);
    const [loading, setLoading] = useState(false);
    const [userId, setUserId] = useState(null);

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        setUserId(user.id || user.user_id || 1);
        fetchDegrees();
        fetchSpecializations();
    }, []);

    const fetchDegrees = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/degree/list`);
            setDegrees(res.data || []);
        } catch (err) {
            console.error('Error fetching degrees:', err);
            toast.error('Failed to load degrees');
        }
    };

    const fetchSpecializations = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${API_BASE_URL}/specialization/list`);
            setSpecializations(res.data || []);
        } catch (err) {
            console.error('Error fetching specializations:', err);
            toast.error('Failed to load specializations');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = useCallback((e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    }, []);

    const handleSave = async () => {
        if (!formData.degree_id || !formData.specialization.trim()) {
            toast.warning('Please fill all fields');
            return;
        }

        setLoading(true);
        try {
            if (formData.specialization_id) {
                await axios.post(`${API_BASE_URL}/specialization/update/${formData.specialization_id}`, {
                    degree_id: parseInt(formData.degree_id),
                    specialization: formData.specialization,
                    updated_id: userId,
                });
                toast.success('Specialization updated successfully');
            } else {
                await axios.post(`${API_BASE_URL}/specialization/addSpecialization`, {
                    degree_id: parseInt(formData.degree_id),
                    specialization: formData.specialization,
                    created_id: userId,
                });
                toast.success('Specialization added successfully');
            }
            handleCancel();
            fetchSpecializations();
        } catch (err) {
            console.error('Error saving specialization:', err);
            toast.error(err.response?.data?.message || 'Failed to save specialization');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setFormData({
            degree_id: '',
            specialization: '',
            specialization_id: null
        });
    };

    const handleEdit = async (specialization) => {
        try {
            const id = specialization.specialization_id || specialization.id;
            const res = await axios.get(`${API_BASE_URL}/specialization/${id}`);
            const data = res.data;
            setFormData({
                specialization_id: data.specialization_id || data.id,
                degree_id: data.degree_id || data.degreeId || '',
                specialization: data.specialization || data.specializationName || '',
            });
        } catch (err) {
            console.error('Error loading specialization details:', err);
            toast.error('Failed to load specialization details');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this specialization?')) return;
        setLoading(true);
        try {
            await axios.delete(`${API_BASE_URL}/specialization/delete/${id}`);
            toast.success('Specialization deleted successfully');
            fetchSpecializations();
        } catch (err) {
            console.error('Error deleting specialization:', err);
            toast.error(err.response?.data?.message || 'Failed to delete specialization');
        } finally {
            setLoading(false);
        }
    };
    
    const handlePageChange = (event, newPage) => {
        setPage(newPage);
    };

    // Filter data for the table based on search query
    const filteredSpecializations = specializations.filter((specialization) => {
        const specName = (specialization.specialization || specialization.specializationName || '').toString().toLowerCase();
        const degree = degrees.find(d => d.degree_id === specialization.degree_id || d.id === specialization.degree_id);
        const degreeName = (degree?.degree || degree?.name || '').toString().toLowerCase();
        return specName.includes(searchQuery.toLowerCase()) || degreeName.includes(searchQuery.toLowerCase());
    });

    const paginatedSpecializations = filteredSpecializations.slice((page - 1) * entriesPerPage, page * entriesPerPage);

    // Reusable Form Row Component
    const FormRow = ({ label, children }) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' }, mb: 2 }}>
            <Typography sx={{ minWidth: { xs: '100%', sm: 100 }, fontWeight: 500 }}>
                {label}
            </Typography>
            {children}
        </Box>
    );

    return (
        <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}> {/* Responsive Padding */}
            {/* Breadcrumbs */}
            <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 2 }}>
                <Link component="button" variant="body1" onClick={onBack} sx={{ color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                    Home
                </Link>
                <Link component="button" variant="body1" onClick={onBack} sx={{ color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                    Master
                </Link>
                <Typography color="text.primary">Specialization</Typography>
            </Breadcrumbs>

            {/* Page Title */}
            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                Specialization
            </Typography>

            {/* Form Card */}
            <Card sx={{ mb: 3, boxShadow: 1, overflow: 'visible' }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
                    <Grid container spacing={4}>
                        {/* Left Column */}
                        <Grid item xs={12} md={6}>
                            <FormRow label="Degree">
                                <FormControl fullWidth size="small">
                                    <Select
                                        name="degree_id"
                                        value={formData.degree_id}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                        disabled={loading}
                                        MenuProps={{ 
                                            disableScrollLock: true,
                                            autoFocus: false
                                        }}
                                    >
                                        <MenuItem value="" disabled><em>Select degree</em></MenuItem>
                                        {degrees.map((degree) => (
                                            <MenuItem key={degree.degree_id || degree.id} value={degree.degree_id || degree.id}>
                                                {degree.degree || degree.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </FormRow>
                        </Grid>
                        
                        {/* Right Column */}
                        <Grid item xs={12} md={6}>
                            <FormRow label="Specialization">
                                <TextField
                                    fullWidth
                                    name="specialization"
                                    placeholder="Specialization name"
                                    value={formData.specialization}
                                    onChange={handleChange}
                                    size="small"
                                    sx={{ bgcolor: 'white' }}
                                    disabled={loading}
                                    autoComplete="off"
                                    inputProps={{ autoComplete: 'off' }}
                                />
                            </FormRow>
                        </Grid>

                        {/* Action Buttons */}
                        <Grid item xs={12}>
                            <Box sx={{ display: 'flex', gap: 2, mt: { xs: 2, md: 0 } }}>
                                <Button
                                    variant="contained"
                                    startIcon={<Save />}
                                    onClick={handleSave}
                                    disabled={loading}
                                    sx={{ bgcolor: '#7c4dff', '&:hover': { bgcolor: '#651fff' }, textTransform: 'none', px: 3 }}
                                >
                                    {formData.specialization_id ? 'Update' : 'Save'}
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
                                onChange={(e) => {
                                    setSearchQuery(e.target.value);
                                    setPage(1); // Reset page on search
                                }}
                                sx={{ minWidth: 200 }}
                            />
                        </Box>
                    </Box>

                    {/* Data Table */}
                    <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid #e0e0e0' }}>
                        <Table sx={{ minWidth: 650 }} aria-label="specialization table">
                            <TableHead>
                                <TableRow sx={{ '& th': { fontWeight: 600, bgcolor: '#f5f5ff', borderBottom: '2px solid #e0e0e0', whiteSpace: 'nowrap' } }}>
                                    <TableCell>Specialization Name</TableCell>
                                    <TableCell>Degree Name</TableCell>
                                    <TableCell align="center">Edit</TableCell>
                                    <TableCell align="center">Delete</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {loading ? (
                                    <TableRow>
                                        <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                                            <CircularProgress />
                                        </TableCell>
                                    </TableRow>
                                ) : paginatedSpecializations.length > 0 ? (
                                    paginatedSpecializations.map((specialization) => {
                                        const degree = degrees.find(d => d.degree_id === specialization.degree_id || d.id === specialization.degree_id);
                                        return (
                                            <TableRow key={specialization.specialization_id || specialization.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                                <TableCell component="th" scope="row">{specialization.specialization || specialization.specializationName}</TableCell>
                                                <TableCell>{degree?.degree || degree?.name || 'N/A'}</TableCell>
                                                <TableCell align="center">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => handleEdit(specialization)}
                                                        sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' }, width: 32, height: 32 }}
                                                        aria-label={`Edit ${specialization.specialization || specialization.specializationName}`}
                                                    >
                                                        <Edit fontSize="inherit" />
                                                    </IconButton>
                                                </TableCell>
                                                <TableCell align="center">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => handleDelete(specialization.specialization_id || specialization.id)}
                                                        sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' }, width: 32, height: 32 }}
                                                        aria-label={`Delete ${specialization.specialization || specialization.specializationName}`}
                                                    >
                                                        <Delete fontSize="inherit" />
                                                    </IconButton>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={4} align="center">No specializations found.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {/* Table Footer Info */}
                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                            Showing {filteredSpecializations.length === 0 ? 0 : (page - 1) * entriesPerPage + 1} to {Math.min(page * entriesPerPage, filteredSpecializations.length)} of {filteredSpecializations.length} entries
                        </Typography>
                        {/* Pagination Buttons */}
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            <Button
                                size="small"
                                onClick={() => setPage(prev => Math.max(prev - 1, 1))}
                                disabled={page === 1}
                            >
                                Previous
                            </Button>
                            <Typography sx={{ display: 'flex', alignItems: 'center', px: 1 }}>
                                Page {page}
                            </Typography>
                            <Button
                                size="small"
                                onClick={() => setPage(prev => prev + 1)}
                                disabled={page * entriesPerPage >= filteredSpecializations.length}
                            >
                                Next
                            </Button>
                        </Box>
                    </Box>
                </CardContent>
            </Card>

            {/* Toast Notifications */}
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
        </Box>
    );
}