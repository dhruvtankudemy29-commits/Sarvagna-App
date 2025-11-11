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

export default function TalentMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [page, setPage] = useState(1);
    const [formData, setFormData] = useState({
        talent_name: '',
        talent_id: null
    });
    const [talents, setTalents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [userId, setUserId] = useState(null);

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        setUserId(user.id || user.user_id || 1);
        fetchTalents();
    }, []);

    const fetchTalents = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${API_BASE_URL}/talent/list`);
            setTalents(res.data || []);
        } catch (err) {
            console.error('Error fetching talents:', err);
            toast.error('Failed to load talents');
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
        if (!formData.talent_name.trim()) {
            toast.warning('Please enter talent name');
            return;
        }

        setLoading(true);
        try {
            if (formData.talent_id) {
                await axios.post(`${API_BASE_URL}/talent/update/${formData.talent_id}`, {
                    talent_name: formData.talent_name,
                    updated_id: userId,
                });
                toast.success('Talent updated successfully');
            } else {
                await axios.post(`${API_BASE_URL}/talent/addTalent`, {
                    talent_name: formData.talent_name,
                    created_id: userId,
                });
                toast.success('Talent added successfully');
            }
            handleCancel();
            fetchTalents();
        } catch (err) {
            console.error('Error saving talent:', err);
            toast.error(err.response?.data?.message || 'Failed to save talent');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setFormData({
            talent_name: '',
            talent_id: null
        });
    };

    const handleEdit = async (talent) => {
        try {
            const id = talent.talent_id || talent.id;
            const res = await axios.get(`${API_BASE_URL}/talent/${id}`);
            const data = res.data;
            setFormData({
                talent_id: data.talent_id || data.id,
                talent_name: data.talent_name || data.talentName || '',
            });
        } catch (err) {
            console.error('Error loading talent details:', err);
            toast.error('Failed to load talent details');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this talent?')) return;
        setLoading(true);
        try {
            await axios.delete(`${API_BASE_URL}/talent/delete/${id}`);
            toast.success('Talent deleted successfully');
            fetchTalents();
        } catch (err) {
            console.error('Error deleting talent:', err);
            toast.error(err.response?.data?.message || 'Failed to delete talent');
        } finally {
            setLoading(false);
        }
    };

    // Filter data for the table based on search query
    const filteredTalents = talents.filter((talent) => {
        const talentName = (talent.talent_name || talent.talentName || '').toString().toLowerCase();
        return talentName.includes(searchQuery.toLowerCase());
    });

    const paginatedTalents = filteredTalents.slice((page - 1) * entriesPerPage, page * entriesPerPage);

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
                <Typography color="text.primary">Talent</Typography>
            </Breadcrumbs>

            {/* Page Title */}
            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                Talent
            </Typography>

            {/* Form Card */}
            <Card sx={{ mb: 3, boxShadow: 1 }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}> {/* Responsive Padding */}
                    <Grid container spacing={3} alignItems="center">
                        {/* Talent Name */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 100 }, fontWeight: 500 }}>
                                    Talent Name
                                </Typography>
                                <TextField
                                    fullWidth
                                    name="talent_name"
                                    placeholder="Talent name"
                                    value={formData.talent_name}
                                    onChange={handleChange}
                                    size="small"
                                    sx={{ bgcolor: 'white' }}
                                    disabled={loading}
                                    autoComplete="off"
                                    inputProps={{ autoComplete: 'off' }}
                                />
                            </Box>
                        </Grid>

                        {/* Action Buttons */}
                         <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'flex-start' } , mt: { xs: 2, md: 0 } }}>
                                <Button
                                    variant="contained"
                                    startIcon={<Save />}
                                    onClick={handleSave}
                                    disabled={loading}
                                    sx={{ bgcolor: '#7c4dff', '&:hover': { bgcolor: '#651fff' }, textTransform: 'none', px: 3 }}
                                >
                                    {formData.talent_id ? 'Update' : 'Save'}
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
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}> {/* Responsive Padding */}
                    {/* Table Controls */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2">Show</Typography>
                            <Select
                                size="small"
                                value={entriesPerPage}
                                onChange={(e) => {
                                    setEntriesPerPage(Number(e.target.value));
                                    setPage(1); // Reset page on changing entries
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
                        <Table sx={{ minWidth: 650 }} aria-label="talent table">
                            <TableHead>
                                <TableRow sx={{ '& th': { fontWeight: 600, bgcolor: '#f5f5ff', borderBottom: '2px solid #e0e0e0', whiteSpace: 'nowrap' } }}>
                                    <TableCell>Talent Name</TableCell>
                                    <TableCell align="center">Edit</TableCell>
                                    <TableCell align="center">Delete</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {loading ? (
                                    <TableRow>
                                        <TableCell colSpan={3} align="center" sx={{ py: 4 }}>
                                            <CircularProgress />
                                        </TableCell>
                                    </TableRow>
                                ) : paginatedTalents.length > 0 ? (
                                    paginatedTalents.map((talent) => (
                                        <TableRow key={talent.talent_id || talent.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                            <TableCell component="th" scope="row">{talent.talent_name || talent.talentName}</TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleEdit(talent)}
                                                    sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' }, width: 32, height: 32 }}
                                                    aria-label={`Edit ${talent.talent_name || talent.talentName}`}
                                                >
                                                    <Edit fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleDelete(talent.talent_id || talent.id)}
                                                    sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' }, width: 32, height: 32 }}
                                                     aria-label={`Delete ${talent.talent_name || talent.talentName}`}
                                                >
                                                    <Delete fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={3} align="center">No talents found.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {/* Table Footer Info */}
                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="body2" color="text.secondary">
                            Showing {filteredTalents.length === 0 ? 0 : (page - 1) * entriesPerPage + 1} to {Math.min(page * entriesPerPage, filteredTalents.length)} of {filteredTalents.length} entries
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
                                disabled={page * entriesPerPage >= filteredTalents.length}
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