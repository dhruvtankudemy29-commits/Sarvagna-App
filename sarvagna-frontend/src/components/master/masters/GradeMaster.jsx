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
    Snackbar,
    CircularProgress,
} from '@mui/material';
import {
    Edit,
    Delete,
    Save,
    Cancel,
    NavigateNext,
} from '@mui/icons-material';

const API_BASE_URL = 'http://localhost:5000/api/grade';

export default function GradeMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [formData, setFormData] = useState({
        grade_name: '',
        grade_id: null
    });
    const [grades, setGrades] = useState([]);
    const [loading, setLoading] = useState(false);
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success'
    });

    useEffect(() => {
        fetchGrades();
    }, []);

    const fetchGrades = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/list`);
            if (!response.ok) throw new Error('Failed to fetch grades');
            const data = await response.json();
            setGrades(data);
        } catch (error) {
            console.error('Error fetching grades:', error);
            showSnackbar('Failed to fetch grades', 'error');
        } finally {
            setLoading(false);
        }
    };

    const showSnackbar = (message, severity = 'success') => {
        setSnackbar({ open: true, message, severity });
    };

    const handleCloseSnackbar = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSave = async () => {
        if (!formData.grade_name.trim()) {
            showSnackbar('Please enter Grade Name', 'error');
            return;
        }

        setLoading(true);
        try {
            if (formData.grade_id) {
                const response = await fetch(`${API_BASE_URL}/update/${formData.grade_id}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ grade_name: formData.grade_name }),
                });

                if (!response.ok) throw new Error('Failed to update grade');
                const result = await response.json();
                
                if (result.success) {
                    showSnackbar('Grade updated successfully', 'success');
                    handleCancel();
                    fetchGrades();
                }
            } else {
                const response = await fetch(`${API_BASE_URL}/addGrade`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        grade_name: formData.grade_name,
                        created_id: 1
                    }),
                });

                if (!response.ok) throw new Error('Failed to add grade');
                const result = await response.json();
                
                if (result.success) {
                    showSnackbar('Grade added successfully', 'success');
                    handleCancel();
                    fetchGrades();
                }
            }
        } catch (error) {
            console.error('Error saving grade:', error);
            showSnackbar('Failed to save grade', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setFormData({ grade_name: '', grade_id: null });
    };

    const handleEdit = async (grade) => {
        try {
            const response = await fetch(`${API_BASE_URL}/${grade.grade_id}`);
            if (!response.ok) throw new Error('Failed to fetch grade details');
            const data = await response.json();
            
            setFormData({
                grade_name: data.grade_name,
                grade_id: data.grade_id
            });
        } catch (error) {
            console.error('Error fetching grade details:', error);
            showSnackbar('Failed to load grade details', 'error');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this grade?')) {
            return;
        }

        setLoading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/delete/${id}`, {
                method: 'DELETE',
            });

            if (!response.ok) throw new Error('Failed to delete grade');
            const result = await response.json();
            
            if (result.success) {
                showSnackbar('Grade deleted successfully', 'success');
                fetchGrades();
            }
        } catch (error) {
            console.error('Error deleting grade:', error);
            showSnackbar('Failed to delete grade', 'error');
        } finally {
            setLoading(false);
        }
    };

    const filteredGrades = grades.filter((grade) =>
        grade.grade_name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
                <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
                    {snackbar.message}
                </Alert>
            </Snackbar>

            <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 2 }}>
                <Link component="button" variant="body1" onClick={onBack}>Home</Link>
                <Link component="button" variant="body1" onClick={onBack}>Master</Link>
                <Typography color="text.primary">Grade</Typography>
            </Breadcrumbs>

            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>Grade Master</Typography>

            <Card sx={{ mb: 3 }}>
                <CardContent>
                    <Grid container spacing={2} alignItems="center">
                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                label="Grade Name"
                                name="grade_name"
                                value={formData.grade_name}
                                onChange={handleChange}
                                size="small"
                            />
                        </Grid>

                        <Grid item xs={12} md={6} sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'flex-start', md: 'flex-end' } }}>
                            <Button
                                variant="contained"
                                startIcon={<Save />}
                                onClick={handleSave}
                                disabled={loading}
                            >
                                {formData.grade_id ? 'Update' : 'Save'}
                            </Button>
                            <Button
                                variant="outlined"
                                startIcon={<Cancel />}
                                onClick={handleCancel}
                                disabled={loading}
                            >
                                Cancel
                            </Button>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>

            <Card sx={{ boxShadow: 1 }}>
                <CardContent>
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

                    {loading ? (
                        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                            <CircularProgress />
                        </Box>
                    ) : (
                        <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid #e0e0e0' }}>
                            <Table sx={{ minWidth: 450 }} aria-label="grade table">
                                <TableHead>
                                    <TableRow sx={{ '& th': { fontWeight: 600, bgcolor: '#f5f5f5', borderBottom: '2px solid #e0e0e0' } }}>
                                        <TableCell>Grade Name</TableCell>
                                        <TableCell align="center">Edit</TableCell>
                                        <TableCell align="center">Delete</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {filteredGrades.slice(0, entriesPerPage).map((grade) => (
                                        <TableRow key={grade.grade_id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                            <TableCell component="th" scope="row">{grade.grade_name}</TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleEdit(grade)}
                                                    sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' }, width: 32, height: 32 }}
                                                    aria-label={`Edit ${grade.grade_name}`}
                                                >
                                                    <Edit fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleDelete(grade.grade_id)}
                                                    sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' }, width: 32, height: 32 }}
                                                    aria-label={`Delete ${grade.grade_name}`}
                                                >
                                                    <Delete fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}

                                    {filteredGrades.length === 0 && !loading && (
                                        <TableRow>
                                            <TableCell colSpan={3} align="center">No grades found.</TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    )}
                </CardContent>
            </Card>
        </Box>
    );
}