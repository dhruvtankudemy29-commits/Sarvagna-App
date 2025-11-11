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
    FormControl,
    InputLabel,
    Pagination,
} from '@mui/material';
import {
    Edit,
    Delete,
    Save,
    Cancel,
    NavigateNext,
} from '@mui/icons-material';

// --- Placeholder Data ---
const activities = [
    { id: 1, name: 'Bal Pravrutti' },
    { id: 2, name: 'Yuva Pravrutti' },
    { id: 3, name: 'Satsang Pravrutti' },
];

const initialRows = [
    { id: 1, activityName: 'Bal Pravrutti', designationName: 'Ayojak', activityId: 1 },
    { id: 2, activityName: 'Bal Pravrutti', designationName: 'Bal Prakash Nirikshak', activityId: 1 },
    { id: 3, activityName: 'Bal Pravrutti', designationName: 'BSS Sah Sanchalak', activityId: 1 },
    { id: 4, activityName: 'Satsang Pravrutti', designationName: 'BSS Sanchalak', activityId: 3 },
    { id: 5, activityName: 'Yuva Pravrutti', designationName: 'Chhatralay Nirikshak', activityId: 2 },
    { id: 6, activityName: 'Yuva Pravrutti', designationName: 'Chhatralay Sanchalak', activityId: 2 },
    { id: 7, activityName: 'Satsang Pravrutti', designationName: 'Dharmdo Nirikshak', activityId: 3 },
    { id: 8, activityName: 'Yuva Pravrutti', designationName: 'Goshthi Sanchalak', activityId: 2 },
    { id: 9, activityName: 'Satsang Pravrutti', designationName: 'IT Nirikshak', activityId: 3 },
    // ... more rows
];
// --- End Placeholder Data ---

export default function SatsangDesignationMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [formData, setFormData] = useState({
        activityId: '',
        designationName: '',
        id: null // To track if editing
    });
    const [designations, setDesignations] = useState(initialRows); // Data for the table
    const [page, setPage] = useState(1);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSave = () => {
        // --- Placeholder Save Logic ---
        if (!formData.activityId || !formData.designationName) {
            alert('Please fill all fields');
            return;
        }
        console.log('Simulating Save:', formData);

        const activity = activities.find(a => a.id === formData.activityId);

        if (formData.id) { // Simulate Update
            setDesignations(designations.map(d => d.id === formData.id ? {
                ...d,
                designationName: formData.designationName,
                activityName: activity?.name || 'N/A',
                activityId: formData.activityId,
            } : d));
        } else { // Simulate Add
            const newDesignation = {
                id: designations.length > 0 ? Math.max(...designations.map(d => d.id)) + 1 : 1,
                designationName: formData.designationName,
                activityName: activity?.name || 'N/A',
                activityId: formData.activityId,
            };
            setDesignations([newDesignation, ...designations]);
        }
        handleCancel(); // Clear form
        // --- End Placeholder ---
    };

    const handleCancel = () => {
        setFormData({
            activityId: '',
            designationName: '',
            id: null
        });
    };

    const handleEdit = (designation) => {
        // --- Placeholder Edit Logic ---
        console.log('Simulating Edit - Loading data into form:', designation);
        setFormData({
            activityId: designation.activityId,
            designationName: designation.designationName,
            id: designation.id
        });
        // --- End Placeholder ---
    };

    const handleDelete = (id) => {
        // --- Placeholder Delete Logic ---
        if (window.confirm('Are you sure you want to delete this designation?')) {
            console.log('Simulating Delete:', id);
            setDesignations(designations.filter((d) => d.id !== id));
        }
        // --- End Placeholder ---
    };
    
    const handlePageChange = (event, newPage) => {
        setPage(newPage);
    };

    // Filter data for the table based on search query
    const filteredDesignations = designations.filter((designation) =>
        designation.activityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        designation.designationName.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    // Paginate data
    const paginatedDesignations = filteredDesignations.slice(
        (page - 1) * entriesPerPage,
        page * entriesPerPage
    );

    // Reusable Form Row Component
    const FormRow = ({ label, children }) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' }, mb: 2 }}>
            <Typography sx={{ minWidth: { xs: '100%', sm: 150 }, fontWeight: 500 }}>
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
                <Typography color="text.primary">Satsang Designation</Typography>
            </Breadcrumbs>

            {/* Page Title */}
            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                Satsang Designation
            </Typography>

            {/* Form Card */}
            <Card sx={{ mb: 3, boxShadow: 1, overflow: 'visible' }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
                    <Grid container spacing={4}>
                        {/* Left Column */}
                        <Grid item xs={12} md={6}>
                            <FormRow label="Satsang Activity">
                                <FormControl fullWidth size="small">
                                    <Select
                                        name="activityId"
                                        value={formData.activityId}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled><em>Select Satsang Activity</em></MenuItem>
                                        {activities.map((activity) => (
                                            <MenuItem key={activity.id} value={activity.id}>
                                                {activity.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </FormRow>
                        </Grid>
                        
                        {/* Right Column */}
                        <Grid item xs={12} md={6}>
                            <FormRow label="Satsang Designation">
                                <TextField
                                    fullWidth
                                    name="designationName"
                                    placeholder="Satsang designation name"
                                    value={formData.designationName}
                                    onChange={handleChange}
                                    size="small"
                                    sx={{ bgcolor: 'white' }}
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
                        <Table sx={{ minWidth: 650 }} aria-label="satsang designation table">
                            <TableHead>
                                <TableRow sx={{ '& th': { fontWeight: 600, bgcolor: '#f5f5ff', borderBottom: '2px solid #e0e0e0', whiteSpace: 'nowrap' } }}>
                                    <TableCell>Satsang Activity</TableCell>
                                    <TableCell>Satsang Designation</TableCell>
                                    <TableCell align="center">Edit</TableCell>
                                    <TableCell align="center">Delete</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {paginatedDesignations
                                    .map((designation) => (
                                        <TableRow key={designation.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                            <TableCell component="th" scope="row">{designation.activityName}</TableCell>
                                            <TableCell>{designation.designationName}</TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleEdit(designation)}
                                                    sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' }, width: 32, height: 32 }}
                                                    aria-label={`Edit ${designation.designationName}`}
                                                >
                                                    <Edit fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleDelete(designation.id)}
                                                    sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' }, width: 32, height: 32 }}
                                                    aria-label={`Delete ${designation.designationName}`}
                                                >
                                                    <Delete fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                {filteredDesignations.length === 0 && (
                                     <TableRow>
                                         <TableCell colSpan={4} align="center">No designations found.</TableCell>
                                     </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {/* Table Footer Info & Pagination */}
                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                         <Typography variant="body2" color="text.secondary">
                             Showing {(page - 1) * entriesPerPage + 1} to {Math.min(page * entriesPerPage, filteredDesignations.length)} of {filteredDesignations.length} entries
                         </Typography>
                         <Pagination
                            count={Math.ceil(filteredDesignations.length / entriesPerPage)}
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