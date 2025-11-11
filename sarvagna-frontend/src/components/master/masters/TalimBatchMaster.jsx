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
    Switch,
    FormControlLabel,
    Chip,
    Pagination,
    Alert, // Added for messages
    CircularProgress // Added for loading
} from '@mui/material';
import {
    Edit,
    Delete,
    Save,
    Cancel,
    NavigateNext,
} from '@mui/icons-material';
import axios from 'axios'; // Import axios

// Your API base URL
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// --- Placeholder Data for Dropdowns ---
const years = ['2025', '2024', '2023', '2022', '2021', '2020'];
const batches = ['First', 'Second'];
// --- End Placeholder Data ---

// Assume your main router mounts this at /api/talim-batch
const TALIM_BATCH_API_URL = `${API_BASE_URL}/talim-batch`;

export default function TalimBatchMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [formData, setFormData] = useState({
        year: '',
        batch: 'First',
        startDate: '',
        endDate: '',
        isActive: false,
        id: null // To track if editing
    });
    const [talimBatches, setTalimBatches] = useState([]); // Data from API
    const [page, setPage] = useState(1);
    
    // State for loading and messages
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

 const fetchTalimBatches = async () => {
    setLoading(true);
    setError('');
    try {
        const response = await axios.get(`${TALIM_BATCH_API_URL}/list`);

        // ✅ Safely handle array or object response
        const batches = Array.isArray(response.data)
            ? response.data
            : response.data?.data || response.data?.batches || [];

        setTalimBatches(batches);
    } catch (err) {
        console.error("Error fetching talim batches:", err);
        setError('Failed to fetch talim batches');
    } finally {
        setLoading(false);
    }
};

    // Load data on component mount
    useEffect(() => {
        fetchTalimBatches();
    }, []);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSave = async () => {
        if (!formData.year || !formData.batch || !formData.startDate || !formData.endDate) {
            setError('Please fill all required fields');
            return;
        }

        setLoading(true);
        setError('');
        setSuccess('');

        // Data matches the frontend form state
        const dataToSave = {
            talim_year: formData.year,
            batch: formData.batch, // "First" or "Second"
            startDate: formData.startDate,
            endDate: formData.endDate,
            isActive: formData.isActive, // true or false
            created_id: 1 // Placeholder for logged-in user ID
        };

        try {
            if (formData.id) {
                // Update: POST /api/talim-batch/update/:id
                await axios.post(`${TALIM_BATCH_API_URL}/update/${formData.id}`, dataToSave);
                setSuccess('Talim Batch updated successfully!');
            } else {
                // Create: POST /api/talim-batch/addTalim
                await axios.post(`${TALIM_BATCH_API_URL}/addTalim`, dataToSave);
                setSuccess('Talim Batch saved successfully!');
            }
            handleCancel(); // Clear form
            fetchTalimBatches(); // Refresh table
        } catch (err) {
            console.error("Error saving talim batch:", err);
            setError(err.response?.data?.message || 'Failed to save talim batch');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setFormData({
            year: '',
            batch: 'First',
            startDate: '',
            endDate: '',
            isActive: false,
            id: null
        });
        setError('');
        setSuccess('');
    };

    const handleEdit = (batch) => {
        // Data from the table row is already formatted
        setFormData({
            year: batch.talim_year,
            batch: batch.batch,
            startDate: batch.start_date || '', // Handle potential null dates
            endDate: batch.end_date || '',
            isActive: batch.isActive, // This is already a boolean
            id: batch.talim_batch_id
        });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this talim batch?')) {
            setLoading(true);
            setError('');
            setSuccess('');
            try {
                // Delete: DELETE /api/talim-batch/delete/:id
                await axios.delete(`${TALIM_BATCH_API_URL}/delete/${id}`);
                setSuccess('Talim Batch deleted successfully!');
                fetchTalimBatches(); // Refresh table
            } catch (err) {
                console.error("Error deleting talim batch:", err);
                setError(err.response?.data?.message || 'Failed to delete talim batch');
            } finally {
                setLoading(false);
            }
        }
    };
    
    const handlePageChange = (event, newPage) => {
        setPage(newPage);
    };

    // Filter data for the table based on search query
    const filteredBatches = talimBatches.filter((batch) =>
        String(batch.talim_year).toLowerCase().includes(searchQuery.toLowerCase()) ||
        batch.batch.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    // Paginate data
    const paginatedBatches = filteredBatches.slice(
        (page - 1) * entriesPerPage,
        page * entriesPerPage
    );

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
        <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
            {/* Breadcrumbs */}
            <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 2 }}>
                <Link component="button" variant="body1" onClick={onBack} sx={{ color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                    Home
                </Link>
                <Link component="button" variant="body1" onClick={onBack} sx={{ color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                    Master
                </Link>
                <Typography color="text.primary">Talim Batch</Typography>
            </Breadcrumbs>

            {/* Page Title */}
            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                Talim Batch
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
            <Card sx={{ mb: 3, boxShadow: 1, overflow: 'visible' }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
                    <Grid container spacing={3} alignItems="center">
                        {/* Year Dropdown */}
                        <Grid item xs={12} md={6}>
                           <FormRow label="Year">
                                <FormControl fullWidth size="small">
                                    <Select
                                        name="year"
                                        value={formData.year}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled><em>Select year</em></MenuItem>
                                        {years.map((year) => (
                                            <MenuItem key={year} value={year}>
                                                {year}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </FormRow>
                        </Grid>

                        {/* Batch Dropdown */}
                        <Grid item xs={12} md={6}>
                            <FormRow label="Batch">
                                <FormControl fullWidth size="small">
                                    <Select
                                        name="batch"
                                        value={formData.batch}
                                        onChange={handleChange}
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        {batches.map((batch) => (
                                            <MenuItem key={batch} value={batch}>
                                                {batch}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </FormRow>
                        </Grid>

                        {/* Start Date */}
                        <Grid item xs={12} md={6}>
                            <FormRow label="Start Date">
                                <TextField
                                    fullWidth
                                    name="startDate"
                                    placeholder="dd-mm-yyyy"
                                    value={formData.startDate}
                                    onChange={handleChange}
                                    size="small"
                                    type="date"
                                    InputLabelProps={{ shrink: true }}
                                    sx={{ bgcolor: 'white' }}
                                />
                            </FormRow>
                        </Grid>

                        {/* End Date */}
                        <Grid item xs={12} md={6}>
                            <FormRow label="End Date">
                                <TextField
                                    fullWidth
                                    name="endDate"
                                    placeholder="dd-mm-yyyy"
                                    value={formData.endDate}
                                    onChange={handleChange}
                                    size="small"
                                    type="date"
                                    InputLabelProps={{ shrink: true }}
                                    sx={{ bgcolor: 'white' }}
                                />
                            </FormRow>
                        </Grid>
                        
                        {/* Is Active Switch */}
                        <Grid item xs={12} md={6}>
                            <FormRow label="Is Active">
                                <FormControlLabel
                                    control={
                                        <Switch
                                            name="isActive"
                                            checked={formData.isActive}
                                            onChange={handleChange}
                                        />
                                    }
                                    label=""
                                />
                            </FormRow>
                        </Grid>

                        {/* Action Buttons */}
                        <Grid item xs={12}>
                            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                                <Button
                                    variant="contained"
                                    startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <Save />}
                                    onClick={handleSave}
                                    disabled={loading}
                                    sx={{ bgcolor: '#7c4dff', '&:hover': { bgcolor: '#651fff' }, textTransform: 'none', px: 3 }}
                                >
                                    {formData.id ? 'Update' : 'Save'}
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

                    {/* Loading State */}
                    {loading && (
                        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                            <CircularProgress />
                        </Box>
                    )}

                    {/* Data Table */}
                    {!loading && (
                        <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid #e0e0e0' }}>
                            <Table sx={{ minWidth: 650 }} aria-label="talim batch table">
                                <TableHead>
                                    <TableRow sx={{ '& th': { fontWeight: 600, bgcolor: '#f5f5f5', borderBottom: '2px solid #e0e0e0', whiteSpace: 'nowrap' } }}>
                                        <TableCell>Year</TableCell>
                                        <TableCell>Batch</TableCell>
                                        <TableCell>Current Active</TableCell>
                                        <TableCell align="center">Edit</TableCell>
                                        <TableCell align="center">Delete</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {paginatedBatches
                                        .map((batch) => (
                                            <TableRow key={batch.talim_batch_id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                                <TableCell component="th" scope="row">{batch.talim_year}</TableCell>
                                                <TableCell>{batch.batch}</TableCell>
                                                <TableCell>
                                                    {batch.isActive && (
                                                        <Chip label="Activated" color="success" size="small" sx={{ borderRadius: '4px', height: '20px', fontSize: '0.75rem' }} />
                                                    )}
                                                </TableCell>
                                                <TableCell align="center">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => handleEdit(batch)}
                                                        sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' }, width: 32, height: 32 }}
                                                        aria-label={`Edit ${batch.talim_year} ${batch.batch}`}
                                                    >
                                                        <Edit fontSize="inherit" />
                                                    </IconButton>
                                                </TableCell>
                                                <TableCell align="center">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => handleDelete(batch.talim_batch_id)}
                                                        sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' }, width: 32, height: 32 }}
                                                        aria-label={`Delete ${batch.talim_year} ${batch.batch}`}
                                                    >
                                                        <Delete fontSize="inherit" />
                                                    </IconButton>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    {filteredBatches.length === 0 && !loading && (
                                        <TableRow>
                                            <TableCell colSpan={5} align="center">No talim batches found.</TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    )}

                    {/* Table Footer Info & Pagination */}
                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                         <Typography variant="body2" color="text.secondary">
                             Showing {filteredBatches.length === 0 ? 0 : (page - 1) * entriesPerPage + 1} to {Math.min(page * entriesPerPage, filteredBatches.length)} of {filteredBatches.length} entries
                         </Typography>
                         <Pagination
                            count={Math.ceil(filteredBatches.length / entriesPerPage)}
                            page={page}
                            onChange={handlePageChange}
                            color="primary"
                            size="small"
                        />
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}