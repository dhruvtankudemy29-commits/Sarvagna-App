import React, { useState } from 'react';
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
} from '@mui/material';
import {
    Edit,
    Delete,
    Save,
    Cancel,
    NavigateNext,
} from '@mui/icons-material';

// --- Placeholder Data ---
const initialRows = [
    { id: 1, activityName: 'Bal Pravrutti' },
    { id: 2, activityName: 'BAPS Mandir Seva' },
    { id: 3, activityName: 'Kishore Pravrutti' },
];
// --- End Placeholder Data ---

export default function SatsangActivityMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [formData, setFormData] = useState({
        activityName: '',
        id: null // To track if editing
    });
    const [activities, setActivities] = useState(initialRows); // Data for the table
    const [page, setPage] = useState(1); // For pagination logic if needed

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSave = () => {
        // --- Placeholder Save Logic ---
        if (!formData.activityName) {
            alert('Please enter Satsang Activity Name');
            return;
        }
        console.log('Simulating Save:', formData);

        if (formData.id) { // Simulate Update
            setActivities(activities.map(a => a.id === formData.id ? { ...formData, activityName: formData.activityName } : a));
        } else { // Simulate Add
            const newActivity = {
                id: activities.length > 0 ? Math.max(...activities.map(a => a.id)) + 1 : 1,
                activityName: formData.activityName,
            };
            setActivities([...activities, newActivity]);
        }
        handleCancel(); // Clear form
        // --- End Placeholder ---
    };

    const handleCancel = () => {
        setFormData({
            activityName: '',
            id: null
        });
    };

    const handleEdit = (activity) => {
        // --- Placeholder Edit Logic ---
        console.log('Simulating Edit - Loading data into form:', activity);
        setFormData({
            activityName: activity.activityName,
            id: activity.id
        });
        // --- End Placeholder ---
    };

    const handleDelete = (id) => {
        // --- Placeholder Delete Logic ---
        if (window.confirm('Are you sure you want to delete this satsang activity?')) {
            console.log('Simulating Delete:', id);
            setActivities(activities.filter((a) => a.id !== id));
        }
        // --- End Placeholder ---
    };

    // Filter data for the table based on search query
    const filteredActivities = activities.filter((activity) =>
        activity.activityName.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    // Paginate data
    const paginatedActivities = filteredActivities.slice(
        (page - 1) * entriesPerPage,
        page * entriesPerPage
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
                <Typography color="text.primary">Satsang Activity</Typography>
            </Breadcrumbs>

            {/* Page Title */}
            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                Satsang Activity
            </Typography>

            {/* Form Card */}
            <Card sx={{ mb: 3, boxShadow: 1 }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}> {/* Responsive Padding */}
                    <Grid container spacing={3} alignItems="center">
                        {/* Satsang Activity Name */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 130 }, fontWeight: 500 }}>
                                    Satsang Activity
                                </Typography>
                                <TextField
                                    fullWidth
                                    name="activityName"
                                    placeholder="Satsang activity name"
                                    value={formData.activityName}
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
                        <Table sx={{ minWidth: 650 }} aria-label="satsang activity table">
                            <TableHead>
                                <TableRow sx={{ '& th': { fontWeight: 600, bgcolor: '#f5f5ff', borderBottom: '2px solid #e0e0e0', whiteSpace: 'nowrap' } }}>
                                    <TableCell>Satsang Activity Name</TableCell>
                                    <TableCell align="center">Edit</TableCell>
                                    <TableCell align="center">Delete</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {paginatedActivities
                                    .map((activity) => (
                                        <TableRow key={activity.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                            <TableCell component="th" scope="row">{activity.activityName}</TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleEdit(activity)}
                                                    sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' }, width: 32, height: 32 }}
                                                    aria-label={`Edit ${activity.activityName}`}
                                                >
                                                    <Edit fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleDelete(activity.id)}
                                                    sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' }, width: 32, height: 32 }}
                                                     aria-label={`Delete ${activity.activityName}`}
                                                >
                                                    <Delete fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                {filteredActivities.length === 0 && (
                                     <TableRow>
                                         <TableCell colSpan={3} align="center">No satsang activities found.</TableCell>
                                     </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {/* Table Footer Info */}
                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                         <Typography variant="body2" color="text.secondary">
                             Showing {filteredActivities.length === 0 ? 0 : (page - 1) * entriesPerPage + 1} to {Math.min(page * entriesPerPage, filteredActivities.length)} of {filteredActivities.length} entries
                         </Typography>
                         {/* Consider adding a proper Pagination component here for larger datasets */}
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}