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
    Paper, // Added for table container styling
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

// API base for backend employment routes
const API_BASE = 'http://localhost:5000/api/employment';

export default function EmploymentMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [formData, setFormData] = useState({
        employmentName: '',
        id: null // To track if editing
    });
    const [employments, setEmployments] = useState([]); // Data from backend
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    // Fetch list from backend
    const fetchEmployments = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${API_BASE}/list`);
            // Backend returns employment_name and employment_id
            const mapped = res.data.map((r) => ({
                id: r.employment_id,
                employmentName: r.employment_name,
                raw: r,
            }));
            setEmployments(mapped);
        } catch (err) {
            console.error('Error fetching employments', err);
            toast.error('Failed to load employment list');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployments();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleSave = async () => {
        if (!formData.employmentName) {
            toast.warn('Please enter Employment Name');
            return;
        }
        try {
            if (formData.id) {
                // Update
                await axios.post(`${API_BASE}/update/${formData.id}`, { employment_name: formData.employmentName });
                toast.success('Employment updated');
            } else {
                // Create
                await axios.post(`${API_BASE}/addEmployment`, { employment_name: formData.employmentName });
                toast.success('Employment added');
            }
            await fetchEmployments();
            handleCancel();
        } catch (err) {
            console.error('Save error', err);
            toast.error('Failed to save employment');
        } 
    };

    const handleCancel = () => {
        setFormData({
            employmentName: '',
            id: null
        });
    };

    const handleEdit = (employment) => {
        // Load latest data from backend for the selected id
        (async () => {
            try {
                setLoading(true);
                const res = await axios.get(`${API_BASE}/${employment.id}`);
                const data = res.data;
                setFormData({
                    employmentName: data.employment_name,
                    id: data.employment_id,
                });
            } catch (err) {
                console.error('Error loading employment', err);
                toast.error('Failed to load employment details');
            } finally {
                setLoading(false);
            }
        })();
    };

    const handleDelete = (id) => {
        if (!window.confirm('Are you sure you want to delete this employment type?')) return;
        (async () => {
            try {
                setLoading(true);
                await axios.delete(`${API_BASE}/delete/${id}`);
                toast.success('Employment deleted');
                await fetchEmployments();
            } catch (err) {
                console.error('Delete error', err);
                toast.error('Failed to delete employment');
            } finally {
                setLoading(false);
            }
        })();
    };

    // Filter data for the table based on search query
    const filteredEmployments = employments.filter((employment) =>
        employment.employmentName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}> {/* Responsive Padding */}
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
                <Typography color="text.primary">Employment</Typography>
            </Breadcrumbs>

            {/* Page Title */}
            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                Employment
            </Typography>

            {/* Form Card */}
            <Card sx={{ mb: 3, boxShadow: 1 }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}> {/* Responsive Padding */}
                    <Grid container spacing={3} alignItems="center">
                        {/* Employment Name */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 130 }, fontWeight: 500 }}>
                                    Employment Name
                                </Typography>
                                <TextField
                                    fullWidth
                                    name="employmentName"
                                    placeholder="Employment name"
                                    value={formData.employmentName}
                                    onChange={handleChange}
                                    size="small"
                                    sx={{ bgcolor: 'white' }}
                                />
                            </Box>
                        </Grid>

                        {/* Action Buttons */}
                         <Grid item xs={12} md={6}> {/* Align buttons next to the input on medium+ screens */}
                            <Box sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'flex-start' } , mt: { xs: 2, md: 0 } }}> {/* Align left, add margin top on small screens */}
                                <Button
                                    variant="contained"
                                    startIcon={<Save />}
                                    onClick={handleSave}
                                    sx={{ bgcolor: '#7c4dff', '&:hover': { bgcolor: '#651fff' }, textTransform: 'none', px: 3 }}
                                >
                                    {formData.id ? 'Update' : 'Save'}
                                </Button>
                                <Button
                                    variant="contained"
                                    startIcon={<Cancel />}
                                    onClick={handleCancel}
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
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}> {/* Responsive Padding */}
                    {/* Table Controls */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2">Show</Typography>
                            <Select
                                size="small"
                                value={entriesPerPage}
                                onChange={(e) => setEntriesPerPage(Number(e.target.value))}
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
                    <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid #e0e0e0' }}>
                        {loading ? (
                            <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
                                <CircularProgress />
                            </Box>
                        ) : (
                            <Table sx={{ minWidth: 650 }} aria-label="employment table">
                            <TableHead>
                                <TableRow sx={{ '& th': { fontWeight: 600, bgcolor: '#f5f5ff', borderBottom: '2px solid #e0e0e0', whiteSpace: 'nowrap' } }}>
                                    <TableCell>Employment Name</TableCell>
                                    <TableCell align="center">Edit</TableCell>
                                    <TableCell align="center">Delete</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredEmployments
                                    .slice(0, entriesPerPage) // Basic client-side pagination
                                    .map((employment) => (
                                        <TableRow key={employment.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                            <TableCell component="th" scope="row">{employment.employmentName}</TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleEdit(employment)}
                                                    sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' }, width: 32, height: 32 }}
                                                    aria-label={`Edit ${employment.employmentName}`}
                                                >
                                                    <Edit fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleDelete(employment.id)}
                                                    sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' }, width: 32, height: 32 }}
                                                     aria-label={`Delete ${employment.employmentName}`}
                                                >
                                                    <Delete fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                {filteredEmployments.length === 0 && (
                                     <TableRow>
                                         <TableCell colSpan={3} align="center">No employment types found.</TableCell>
                                     </TableRow>
                                )}
                            </TableBody>
                            </Table>
                        )}
                    </TableContainer>

                    {/* Table Footer Info */}
                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                         <Typography variant="body2" color="text.secondary">
                             Showing 1 to {Math.min(entriesPerPage, filteredEmployments.length)} of {filteredEmployments.length} entries
                         </Typography>
                         {/* Consider adding a proper Pagination component here for larger datasets */}
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}