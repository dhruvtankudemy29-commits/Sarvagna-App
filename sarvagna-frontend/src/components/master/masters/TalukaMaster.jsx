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
    FormControl,
    Grid,
    Breadcrumbs,
    Link,
    InputLabel, // Added for consistency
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
const countries = [
    { id: 1, name: 'India' },
    { id: 2, name: 'USA' },
];

const states = {
    1: [{ id: 10, name: 'Gujarat' }, { id: 11, name: 'Maharashtra' }],
    2: [{ id: 20, name: 'California' }, { id: 21, name: 'New York' }],
};

const districts = {
    10: [{ id: 100, name: 'Kutch' }, { id: 101, name: 'Ahmedabad' }],
    11: [{ id: 110, name: 'Mumbai' }, { id: 111, name: 'Pune' }],
    20: [{ id: 200, name: 'Los Angeles' }, { id: 201, name: 'San Francisco' }],
    21: [{ id: 210, name: 'New York City' }, { id: 211, name: 'Buffalo' }],
};

const initialRows = [
    { id: 1, talukaName: 'Abdasa', districtName: 'Kutch', stateName: 'Gujarat', countryName: 'India', districtId: 100, stateId: 10, countryId: 1 },
    { id: 2, talukaName: 'Viramgam', districtName: 'Ahmedabad', stateName: 'Gujarat', countryName: 'India', districtId: 101, stateId: 10, countryId: 1 },
];
// --- End Placeholder Data ---


export default function TalukaMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [formData, setFormData] = useState({
        countryId: '',
        stateId: '',
        districtId: '',
        talukaName: '',
        id: null // To track if editing
    });

    // Data states
    const [availableStates, setAvailableStates] = useState([]);
    const [availableDistricts, setAvailableDistricts] = useState([]);
    const [talukas, setTalukas] = useState(initialRows); // Data for the table

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));

        if (name === 'countryId') {
            setFormData(prev => ({ ...prev, stateId: '', districtId: '' })); // Reset state & district
            setAvailableStates(states[value] || []);
            setAvailableDistricts([]);
        } else if (name === 'stateId') {
             setFormData(prev => ({ ...prev, districtId: '' })); // Reset district
             setAvailableDistricts(districts[value] || []);
        }
    };

    const handleSave = () => {
        // --- Placeholder Save Logic ---
        if (!formData.countryId || !formData.stateId || !formData.districtId || !formData.talukaName) {
            alert('Please fill all fields');
            return;
        }
        console.log('Simulating Save:', formData);

        const country = countries.find(c => c.id === formData.countryId);
        const state = availableStates.find(s => s.id === formData.stateId);
        const district = availableDistricts.find(d => d.id === formData.districtId);


        if (formData.id) { // Simulate Update
             setTalukas(talukas.map(t => t.id === formData.id ? {
                 ...t,
                 talukaName: formData.talukaName,
                 districtName: district?.name || 'N/A',
                 stateName: state?.name || 'N/A',
                 countryName: country?.name || 'N/A',
                 countryId: formData.countryId,
                 stateId: formData.stateId,
                 districtId: formData.districtId,
             } : t));
        } else { // Simulate Add
            const newTaluka = {
                id: talukas.length > 0 ? Math.max(...talukas.map(t => t.id)) + 1 : 1,
                talukaName: formData.talukaName,
                districtName: district?.name || 'N/A',
                stateName: state?.name || 'N/A',
                countryName: country?.name || 'N/A',
                countryId: formData.countryId,
                stateId: formData.stateId,
                districtId: formData.districtId,
            };
            setTalukas([...talukas, newTaluka]);
        }
        handleCancel(); // Clear form
        // --- End Placeholder ---
    };

    const handleCancel = () => {
        setFormData({
            countryId: '',
            stateId: '',
            districtId: '',
            talukaName: '',
            id: null
        });
        setAvailableStates([]);
        setAvailableDistricts([]);
    };

    const handleEdit = (taluka) => {
        // --- Placeholder Edit Logic ---
        console.log('Simulating Edit - Loading data into form:', taluka);
        // Pre-load dependent dropdowns before setting form data
        const statesForCountry = states[taluka.countryId] || [];
        const districtsForState = districts[taluka.stateId] || [];
        setAvailableStates(statesForCountry);
        setAvailableDistricts(districtsForState);

        setFormData({
            countryId: taluka.countryId,
            stateId: taluka.stateId,
            districtId: taluka.districtId,
            talukaName: taluka.talukaName,
            id: taluka.id
        });
        // --- End Placeholder ---
    };

    const handleDelete = (id) => {
        // --- Placeholder Delete Logic ---
        if (window.confirm('Are you sure you want to delete this taluka?')) {
            console.log('Simulating Delete:', id);
            setTalukas(talukas.filter((t) => t.id !== id));
        }
        // --- End Placeholder ---
    };

    // Filter data for the table based on search query
    const filteredTalukas = talukas.filter((taluka) =>
        taluka.talukaName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        taluka.districtName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        taluka.stateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        taluka.countryName.toLowerCase().includes(searchQuery.toLowerCase())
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
                <Typography color="text.primary">Taluka</Typography>
            </Breadcrumbs>

            {/* Page Title */}
            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                Taluka
            </Typography>

            {/* Form Card */}
            <Card sx={{ mb: 3, boxShadow: 1, overflow: 'visible' }}> {/* Ensure dropdown isn't clipped */}
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}> {/* Responsive Padding */}
                    <Grid container spacing={3} alignItems="center"> {/* Align items center */}
                        {/* Country Dropdown */}
                        <Grid item xs={12} md={6}>
                             <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 100 }, fontWeight: 500 }}>
                                    Country
                                </Typography>
                                <FormControl fullWidth size="small">
                                    <Select
                                        name="countryId"
                                        value={formData.countryId}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled><em>Select Country</em></MenuItem>
                                        {countries.map((country) => (
                                            <MenuItem key={country.id} value={country.id}>
                                                {country.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Box>
                        </Grid>

                        {/* State Dropdown */}
                        <Grid item xs={12} md={6}>
                             <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 100 }, fontWeight: 500 }}>
                                    State
                                </Typography>
                                <FormControl fullWidth size="small" disabled={!formData.countryId}>
                                    <Select
                                        name="stateId"
                                        value={formData.stateId}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled><em>Select State</em></MenuItem>
                                        {availableStates.map((state) => (
                                            <MenuItem key={state.id} value={state.id}>
                                                {state.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Box>
                        </Grid>

                         {/* District Dropdown */}
                        <Grid item xs={12} md={6}>
                             <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 100 }, fontWeight: 500 }}>
                                    District
                                </Typography>
                                <FormControl fullWidth size="small" disabled={!formData.stateId}>
                                    <Select
                                        name="districtId"
                                        value={formData.districtId}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled><em>Select District</em></MenuItem>
                                        {availableDistricts.map((district) => (
                                            <MenuItem key={district.id} value={district.id}>
                                                {district.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Box>
                        </Grid>

                        {/* Taluka Name */}
                        <Grid item xs={12} md={6}>
                             <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 100 }, fontWeight: 500 }}>
                                    Taluka
                                </Typography>
                                <TextField
                                    fullWidth
                                    name="talukaName"
                                    placeholder="Taluka name"
                                    value={formData.talukaName}
                                    onChange={handleChange}
                                    size="small"
                                    sx={{ bgcolor: 'white' }}
                                />
                            </Box>
                        </Grid>

                        {/* Action Buttons - Placed below District field */}
                         <Grid item xs={12}>
                             <Box sx={{ display: 'flex', gap: 2, mt: 2 }}> {/* Add margin top */}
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
                                onChange={(e) => setEntriesPerPage(Number(e.target.value))} // Ensure value is number
                                sx={{ minWidth: 70 }}
                                MenuProps={{ // Prevent menu from going behind other elements
                                     disableScrollLock: true,
                                }}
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
                        <Table sx={{ minWidth: 650 }} aria-label="taluka table">
                            <TableHead>
                                <TableRow sx={{ '& th': { fontWeight: 600, bgcolor: '#f5f5f5', borderBottom: '2px solid #e0e0e0', whiteSpace: 'nowrap' } }}>
                                    <TableCell>Taluka Name</TableCell>
                                    <TableCell>District Name</TableCell>
                                    <TableCell>State Name</TableCell>
                                    <TableCell>Country Name</TableCell>
                                    <TableCell align="center">Edit</TableCell>
                                    {/* <TableCell align="center">Delete</TableCell> */}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredTalukas
                                    .slice(0, entriesPerPage) // Basic client-side pagination
                                    .map((taluka) => (
                                        <TableRow key={taluka.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                            <TableCell>{taluka.talukaName}</TableCell>
                                            <TableCell>{taluka.districtName}</TableCell>
                                            <TableCell>{taluka.stateName}</TableCell>
                                            <TableCell>{taluka.countryName}</TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleEdit(taluka)}
                                                    sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' }, width: 32, height: 32 }}
                                                    aria-label={`Edit ${taluka.talukaName}`}
                                                >
                                                    <Edit fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleDelete(taluka.id)}
                                                    sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' }, width: 32, height: 32 }}
                                                     aria-label={`Delete ${taluka.talukaName}`}
                                               >
                                                    <Delete fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                {filteredTalukas.length === 0 && (
                                     <TableRow>
                                         <TableCell colSpan={6} align="center">No talukas found.</TableCell>
                                     </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {/* Table Footer Info */}
                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                         <Typography variant="body2" color="text.secondary">
                             Showing 1 to {Math.min(entriesPerPage, filteredTalukas.length)} of {filteredTalukas.length} entries
                         </Typography>
                         {/* Consider adding a proper Pagination component here for larger datasets */}
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}