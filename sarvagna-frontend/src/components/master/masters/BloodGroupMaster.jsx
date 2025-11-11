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

export default function BloodGroupMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [formData, setFormData] = useState({
        blood_group_name: '',
        blood_group_id: null
    });
    const [bloodGroups, setBloodGroups] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Fetch blood groups on component mount
    useEffect(() => {
        fetchBloodGroups();
    }, []);

    const fetchBloodGroups = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await axios.get(`${API_BASE_URL}/blood-group/list`);
            setBloodGroups(response.data);
        } catch (err) {
            console.error('Error fetching blood groups:', err);
            setError('Failed to load blood groups');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSave = async () => {
        if (!formData.blood_group_name.trim()) {
            setError('Please enter Blood Group Name');
            return;
        }

        setLoading(true);
        setError('');
        setSuccess('');

        try {
            if (formData.blood_group_id) {
                // Update existing blood group
                await axios.put(
                    `${API_BASE_URL}/blood-group/update/${formData.blood_group_id}`,
                    { blood_group_name: formData.blood_group_name }
                );
                setSuccess('Blood group updated successfully');
            } else {
                // Add new blood group
                await axios.post(`${API_BASE_URL}/blood-group/addBloodGroup`, {
                    blood_group_name: formData.blood_group_name,
                    created_id: 1 // Replace with actual logged-in user ID
                });
                setSuccess('Blood group added successfully');
            }
            
            handleCancel();
            fetchBloodGroups();
        } catch (err) {
            console.error('Error saving blood group:', err);
            setError(err.response?.data?.message || 'Failed to save blood group');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setFormData({
            blood_group_name: '',
            blood_group_id: null
        });
        setError('');
        setSuccess('');
    };

    const handleEdit = async (bloodGroup) => {
        try {
            // Fetch fresh data from server
            const response = await axios.get(`${API_BASE_URL}/blood-group/${bloodGroup.blood_group_id}`);
            setFormData({
                blood_group_name: response.data.blood_group_name,
                blood_group_id: response.data.blood_group_id
            });
            setError('');
            setSuccess('');
        } catch (err) {
            console.error('Error loading blood group:', err);
            setError('Failed to load blood group details');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this blood group?')) {
            return;
        }

        setLoading(true);
        setError('');
        setSuccess('');

        try {
            await axios.delete(`${API_BASE_URL}/blood-group/delete/${id}`);
            setSuccess('Blood group deleted successfully');
            fetchBloodGroups();
        } catch (err) {
            console.error('Error deleting blood group:', err);
            setError(err.response?.data?.message || 'Failed to delete blood group');
        } finally {
            setLoading(false);
        }
    };

    // Filter data for the table based on search query
    const filteredBloodGroups = bloodGroups.filter((bloodGroup) =>
        bloodGroup.blood_group_name.toLowerCase().includes(searchQuery.toLowerCase())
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
                <Typography color="text.primary">Blood Group</Typography>
            </Breadcrumbs>

            {/* Page Title */}
            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                Blood Group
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
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
                    <Grid container spacing={3} alignItems="center">
                        {/* Blood Group Name */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 130 }, fontWeight: 500 }}>
                                    Blood Group Name
                                </Typography>
                                <TextField
                                    fullWidth
                                    name="blood_group_name"
                                    placeholder="Blood group name"
                                    value={formData.blood_group_name}
                                    onChange={handleChange}
                                    size="small"
                                    sx={{ bgcolor: 'white' }}
                                />
                            </Box>
                        </Grid>

                        {/* Action Buttons */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'flex-start' }, mt: { xs: 2, md: 0 } }}>
                                <Button
                                    variant="contained"
                                    startIcon={loading ? <CircularProgress size={20} /> : <Save />}
                                    onClick={handleSave}
                                    disabled={loading}
                                    sx={{ bgcolor: '#7c4dff', '&:hover': { bgcolor: '#651fff' }, textTransform: 'none', px: 3 }}
                                >
                                    {formData.blood_group_id ? 'Update' : 'Save'}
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
                                onChange={(e) => setEntriesPerPage(Number(e.target.value))}
                                sx={{ minWidth: 70 }}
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
                            <Table sx={{ minWidth: 650 }}>
                                <TableHead>
                                    <TableRow sx={{ '& th': { fontWeight: 600, bgcolor: '#f5f5f5', borderBottom: '2px solid #e0e0e0' } }}>
                                        <TableCell>Blood Group</TableCell>
                                        <TableCell align="center">Edit</TableCell>
                                        <TableCell align="center">Delete</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {filteredBloodGroups
                                        .slice(0, entriesPerPage)
                                        .map((bloodGroup) => (
                                            <TableRow key={bloodGroup.blood_group_id} hover>
                                                <TableCell>{bloodGroup.blood_group_name}</TableCell>
                                                <TableCell align="center">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => handleEdit(bloodGroup)}
                                                        sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' }, width: 32, height: 32 }}
                                                    >
                                                        <Edit fontSize="small" />
                                                    </IconButton>
                                                </TableCell>
                                                <TableCell align="center">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => handleDelete(bloodGroup.blood_group_id)}
                                                        sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' }, width: 32, height: 32 }}
                                                    >
                                                        <Delete fontSize="small" />
                                                    </IconButton>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    {filteredBloodGroups.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan={3} align="center">No blood groups found.</TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    )}

                    {/* Table Footer Info */}
                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="body2" color="text.secondary">
                            Showing 1 to {Math.min(entriesPerPage, filteredBloodGroups.length)} of {filteredBloodGroups.length} entries
                        </Typography>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}