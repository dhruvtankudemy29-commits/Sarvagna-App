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
const degrees = [
    { id: 1, name: 'ITI' },
    { id: 2, name: 'Fine Arts' },
    { id: 3, name: 'CA' },
    { id: 4, name: 'MCom' },
];

const initialRows = [
    { id: 1, specializationName: 'A.C. Repair', degreeName: 'ITI', degreeId: 1 },
    { id: 2, specializationName: 'ABB', degreeName: 'Fine Arts', degreeId: 2 },
    { id: 3, specializationName: 'Account', degreeName: 'CA', degreeId: 3 },
    { id: 4, specializationName: 'Account', degreeName: 'MCom', degreeId: 4 },
];
// --- End Placeholder Data ---

export default function SpecializationMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [formData, setFormData] = useState({
        degreeId: '',
        specializationName: '',
        id: null // To track if editing
    });
    const [specializations, setSpecializations] = useState(initialRows); // Data for the table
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
        if (!formData.degreeId || !formData.specializationName) {
            alert('Please fill all fields');
            return;
        }
        console.log('Simulating Save:', formData);

        const degree = degrees.find(d => d.id === formData.degreeId);

        if (formData.id) { // Simulate Update
            setSpecializations(specializations.map(s => s.id === formData.id ? {
                ...s,
                specializationName: formData.specializationName,
                degreeName: degree?.name || 'N/A',
                degreeId: formData.degreeId,
            } : s));
        } else { // Simulate Add
            const newSpecialization = {
                id: specializations.length > 0 ? Math.max(...specializations.map(s => s.id)) + 1 : 1,
                specializationName: formData.specializationName,
                degreeName: degree?.name || 'N/A',
                degreeId: formData.degreeId,
            };
            setSpecializations([newSpecialization, ...specializations]);
        }
        handleCancel(); // Clear form
        // --- End Placeholder ---
    };

    const handleCancel = () => {
        setFormData({
            degreeId: '',
            specializationName: '',
            id: null
        });
    };

    const handleEdit = (specialization) => {
        // --- Placeholder Edit Logic ---
        console.log('Simulating Edit - Loading data into form:', specialization);
        setFormData({
            degreeId: specialization.degreeId,
            specializationName: specialization.specializationName,
            id: specialization.id
        });
        // --- End Placeholder ---
    };

    const handleDelete = (id) => {
        // --- Placeholder Delete Logic ---
        if (window.confirm('Are you sure you want to delete this specialization?')) {
            console.log('Simulating Delete:', id);
            setSpecializations(specializations.filter((s) => s.id !== id));
        }
        // --- End Placeholder ---
    };
    
    const handlePageChange = (event, newPage) => {
        setPage(newPage);
    };

    // Filter data for the table based on search query
    const filteredSpecializations = specializations.filter((specialization) =>
        specialization.specializationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        specialization.degreeName.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    // Paginate data
    const paginatedSpecializations = filteredSpecializations.slice(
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
                                        name="degreeId"
                                        value={formData.degreeId}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled><em>Select degree</em></MenuItem>
                                        {degrees.map((degree) => (
                                            <MenuItem key={degree.id} value={degree.id}>
                                                {degree.name}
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
                                    name="specializationName"
                                    placeholder="Specialization name"
                                    value={formData.specializationName}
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
                                {paginatedSpecializations
                                    .map((specialization) => (
                                        <TableRow key={specialization.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                            <TableCell component="th" scope="row">{specialization.specializationName}</TableCell>
                                            <TableCell>{specialization.degreeName}</TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleEdit(specialization)}
                                                    sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' }, width: 32, height: 32 }}
                                                    aria-label={`Edit ${specialization.specializationName}`}
                                                >
                                                    <Edit fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleDelete(specialization.id)}
                                                    sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' }, width: 32, height: 32 }}
                                                    aria-label={`Delete ${specialization.specializationName}`}
                                                >
                                                    <Delete fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                {filteredSpecializations.length === 0 && (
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
                         {/* Pagination component is not in the screenshot, but added for consistency */}
                         {/* <Pagination
                            count={Math.ceil(filteredSpecializations.length / entriesPerPage)}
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