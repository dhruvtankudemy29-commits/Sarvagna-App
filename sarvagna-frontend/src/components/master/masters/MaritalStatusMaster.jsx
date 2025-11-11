import React, { useState, useEffect } from 'react';
import {
    Box, Typography, Button, Card, CardContent, Table, TableBody, TableCell,
    TableContainer, TableHead, TableRow, IconButton, TextField, Select, MenuItem,
    Grid, Breadcrumbs, Link, Paper
} from '@mui/material';
import { Edit, Delete, Save, Cancel, NavigateNext } from '@mui/icons-material';
import axios from 'axios';
import { toast } from 'react-toastify';

const API_BASE = "http://localhost:5000/api/marital-status"; // ✅ Update base URL if needed

export default function MaritalStatusMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [formData, setFormData] = useState({
        marital_status_name: '',
        marital_status_id: null
    });
    const [maritalStatuses, setMaritalStatuses] = useState([]);

    // ✅ Fetch marital statuses on load
    useEffect(() => {
        fetchMaritalStatuses();
    }, []);

    const fetchMaritalStatuses = async () => {
        try {
            const res = await axios.get(`${API_BASE}/list`);
            setMaritalStatuses(res.data);
        } catch (err) {
            console.error("Error fetching marital statuses:", err);
            toast.error("Error fetching marital statuses");
        }
    };

    // ✅ Handle input
    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    // ✅ Add / Update
    const handleSave = async () => {
        if (!formData.marital_status_name.trim()) {
            toast.warning('Please enter Marital Status Name');
            return;
        }

        try {
            if (formData.marital_status_id) {
                // Update existing
                await axios.post(`${API_BASE}/update/${formData.marital_status_id}`, {
                    marital_status_name: formData.marital_status_name
                });
                toast.success("Marital status updated successfully");
            } else {
                // Add new
                await axios.post(`${API_BASE}/addMaritalStatus`, {
                    marital_status_name: formData.marital_status_name,
                    created_id: 1 // use logged in user later
                });
                toast.success("Marital status added successfully");
            }

            handleCancel();
            fetchMaritalStatuses();
        } catch (err) {
            console.error("Error saving marital status:", err);
            toast.error("Error saving marital status");
        }
    };

    // ✅ Clear form
    const handleCancel = () => {
        setFormData({
            marital_status_name: '',
            marital_status_id: null
        });
    };

    // ✅ Edit
    const handleEdit = async (id) => {
        try {
            const res = await axios.get(`${API_BASE}/${id}`);
            setFormData({
                marital_status_name: res.data.marital_status_name,
                marital_status_id: res.data.marital_status_id
            });
        } catch (err) {
            console.error("Error loading marital status:", err);
            toast.error("Error loading marital status for edit");
        }
    };

    // ✅ Delete
    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this marital status?')) {
            try {
                await axios.delete(`${API_BASE}/delete/${id}`);
                toast.success("Marital status deleted successfully");
                fetchMaritalStatuses();
            } catch (err) {
                console.error("Error deleting marital status:", err);
                toast.error("Error deleting marital status");
            }
        }
    };

    // ✅ Filter for search
    const filteredMaritalStatuses = maritalStatuses.filter((status) =>
        status.marital_status_name?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
            {/* Breadcrumbs */}
            <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 2 }}>
                <Link component="button" variant="body1" onClick={onBack} sx={{ color: 'primary.main', textDecoration: 'none' }}>
                    Home
                </Link>
                <Link component="button" variant="body1" onClick={onBack} sx={{ color: 'primary.main', textDecoration: 'none' }}>
                    Master
                </Link>
                <Typography color="text.primary">Marital Status</Typography>
            </Breadcrumbs>

            {/* Title */}
            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                Marital Status
            </Typography>

            {/* Form */}
            <Card sx={{ mb: 3, boxShadow: 1 }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
                    <Grid container spacing={3} alignItems="center">
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Typography sx={{ minWidth: 130, fontWeight: 500 }}>
                                    Marital Status
                                </Typography>
                                <TextField
                                    fullWidth
                                    name="marital_status_name"
                                    placeholder="Marital status name"
                                    value={formData.marital_status_name}
                                    onChange={handleChange}
                                    size="small"
                                    sx={{ bgcolor: 'white' }}
                                />
                            </Box>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', gap: 2 }}>
                                <Button
                                    variant="contained"
                                    startIcon={<Save />}
                                    onClick={handleSave}
                                    sx={{ bgcolor: '#7c4dff', '&:hover': { bgcolor: '#651fff' } }}
                                >
                                    {formData.marital_status_id ? 'Update' : 'Save'}
                                </Button>
                                <Button
                                    variant="contained"
                                    startIcon={<Cancel />}
                                    onClick={handleCancel}
                                    sx={{ bgcolor: '#616161', '&:hover': { bgcolor: '#424242' } }}
                                >
                                    Cancel
                                </Button>
                            </Box>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>

            {/* Table */}
            <Card sx={{ boxShadow: 1 }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2">Show</Typography>
                            <Select
                                size="small"
                                value={entriesPerPage}
                                onChange={(e) => setEntriesPerPage(Number(e.target.value))}
                                sx={{ minWidth: 70 }}
                            >
                                {[10, 25, 50, 100].map(n => (
                                    <MenuItem key={n} value={n}>{n}</MenuItem>
                                ))}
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

                    <TableContainer component={Paper} sx={{ border: '1px solid #e0e0e0' }}>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell><b>ID</b></TableCell>
                                    <TableCell><b>Marital Status Name</b></TableCell>
                                    <TableCell align="center"><b>Edit</b></TableCell>
                                    <TableCell align="center"><b>Delete</b></TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredMaritalStatuses.slice(0, entriesPerPage).map((status) => (
                                    <TableRow key={status.marital_status_id}>
                                        <TableCell>{status.marital_status_id}</TableCell>
                                        <TableCell>{status.marital_status_name}</TableCell>
                                        <TableCell align="center">
                                            <IconButton
                                                onClick={() => handleEdit(status.marital_status_id)}
                                                sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' } }}
                                            >
                                                <Edit fontSize="small" />
                                            </IconButton>
                                        </TableCell>
                                        <TableCell align="center">
                                            <IconButton
                                                onClick={() => handleDelete(status.marital_status_id)}
                                                sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' } }}
                                            >
                                                <Delete fontSize="small" />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {filteredMaritalStatuses.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={4} align="center">
                                            No records found.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </CardContent>
            </Card>
        </Box>
    );
}
