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
    10: [{ id: 100, name: 'Navsari' }, { id: 101, name: 'Surat' }],
    11: [{ id: 110, name: 'Mumbai' }, { id: 111, name: 'Pune' }],
    20: [{ id: 200, name: 'Los Angeles' }, { id: 201, name: 'San Francisco' }],
    21: [{ id: 210, name: 'New York City' }, { id: 211, name: 'Buffalo' }],
};

const talukas = {
    100: [{ id: 1000, name: 'Jalalpore' }, { id: 1001, name: 'Navsari City' }],
    101: [{ id: 1010, name: 'Kamrej' }, { id: 1011, name: 'Surat City' }],
    110: [{ id: 1100, name: 'Mumbai' }],
    111: [{ id: 1110, name: 'Pune City' }],
};

const initialRows = [
    { id: 1, cityName: 'Abrama', talukaName: 'Jalalpore', districtName: 'Navsari', stateName: 'Gujarat', countryName: 'India', talukaId: 1000, districtId: 100, stateId: 10, countryId: 1 },
    { id: 2, cityName: 'Abrama (Surat)', talukaName: 'Kamrej', districtName: 'Surat', stateName: 'Gujarat', countryName: 'India', talukaId: 1010, districtId: 101, stateId: 10, countryId: 1 },
];
// --- End Placeholder Data ---

export default function CityVillageMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [formData, setFormData] = useState({
        countryId: '',
        stateId: '',
        districtId: '',
        talukaId: '',
        cityName: '',
        id: null // To track if editing
    });

    // Data states
    const [availableStates, setAvailableStates] = useState([]);
    const [availableDistricts, setAvailableDistricts] = useState([]);
    const [availableTalukas, setAvailableTalukas] = useState([]);
    const [cities, setCities] = useState(initialRows); // Data for the table

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));

        if (name === 'countryId') {
            setFormData(prev => ({ ...prev, stateId: '', districtId: '', talukaId: '' }));
            setAvailableStates(states[value] || []);
            setAvailableDistricts([]);
            setAvailableTalukas([]);
        } else if (name === 'stateId') {
            setFormData(prev => ({ ...prev, districtId: '', talukaId: '' }));
            setAvailableDistricts(districts[value] || []);
            setAvailableTalukas([]);
        } else if (name === 'districtId') {
            setFormData(prev => ({ ...prev, talukaId: '' }));
            setAvailableTalukas(talukas[value] || []);
        }
    };

    const handleSave = () => {
        // --- Placeholder Save Logic ---
        if (!formData.countryId || !formData.stateId || !formData.districtId || !formData.talukaId || !formData.cityName) {
            alert('Please fill all fields');
            return;
        }
        console.log('Simulating Save:', formData);

        const country = countries.find(c => c.id === formData.countryId);
        const state = availableStates.find(s => s.id === formData.stateId);
        const district = availableDistricts.find(d => d.id === formData.districtId);
        const taluka = availableTalukas.find(t => t.id === formData.talukaId);

        if (formData.id) { // Simulate Update
            setCities(cities.map(c => c.id === formData.id ? {
                ...c,
                cityName: formData.cityName,
                talukaName: taluka?.name || 'N/A',
                districtName: district?.name || 'N/A',
                stateName: state?.name || 'N/A',
                countryName: country?.name || 'N/A',
                countryId: formData.countryId,
                stateId: formData.stateId,
                districtId: formData.districtId,
                talukaId: formData.talukaId,
            } : c));
        } else { // Simulate Add
            const newCity = {
                id: cities.length > 0 ? Math.max(...cities.map(c => c.id)) + 1 : 1,
                cityName: formData.cityName,
                talukaName: taluka?.name || 'N/A',
                districtName: district?.name || 'N/A',
                stateName: state?.name || 'N/A',
                countryName: country?.name || 'N/A',
                countryId: formData.countryId,
                stateId: formData.stateId,
                districtId: formData.districtId,
                talukaId: formData.talukaId,
            };
            setCities([...cities, newCity]);
        }
        handleCancel(); // Clear form
        // --- End Placeholder ---
    };

    const handleCancel = () => {
        setFormData({
            countryId: '',
            stateId: '',
            districtId: '',
            talukaId: '',
            cityName: '',
            id: null
        });
        setAvailableStates([]);
        setAvailableDistricts([]);
        setAvailableTalukas([]);
    };

    const handleEdit = (city) => {
        // --- Placeholder Edit Logic ---
        console.log('Simulating Edit - Loading data into form:', city);
        // Pre-load dependent dropdowns before setting form data
        const statesForCountry = states[city.countryId] || [];
        const districtsForState = districts[city.stateId] || [];
        const talukasForDistrict = talukas[city.districtId] || [];
        
        setAvailableStates(statesForCountry);
        setAvailableDistricts(districtsForState);
        setAvailableTalukas(talukasForDistrict);

        setFormData({
            countryId: city.countryId,
            stateId: city.stateId,
            districtId: city.districtId,
            talukaId: city.talukaId,
            cityName: city.cityName,
            id: city.id
        });
        // --- End Placeholder ---
    };

    const handleDelete = (id) => {
        // --- Placeholder Delete Logic ---
        if (window.confirm('Are you sure you want to delete this city?')) {
            console.log('Simulating Delete:', id);
            setCities(cities.filter((c) => c.id !== id));
        }
        // --- End Placeholder ---
    };

    // Filter data for the table based on search query
    const filteredCities = cities.filter((city) =>
        city.cityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        city.talukaName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        city.districtName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        city.stateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        city.countryName.toLowerCase().includes(searchQuery.toLowerCase())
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
                <Typography color="text.primary">City</Typography>
            </Breadcrumbs>

            {/* Page Title */}
            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                City
            </Typography>

            {/* Form Card */}
            <Card sx={{ mb: 3, boxShadow: 1, overflow: 'visible' }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
                    <Grid container spacing={3} alignItems="center">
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
                                        <MenuItem value="" disabled><em>Select country</em></MenuItem>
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
                                        <MenuItem value="" disabled><em>Select state</em></MenuItem>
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
                                        <MenuItem value="" disabled><em>Select district</em></MenuItem>
                                        {availableDistricts.map((district) => (
                                            <MenuItem key={district.id} value={district.id}>
                                                {district.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Box>
                        </Grid>

                        {/* Taluka Dropdown */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 100 }, fontWeight: 500 }}>
                                    Taluka
                                </Typography>
                                <FormControl fullWidth size="small" disabled={!formData.districtId}>
                                    <Select
                                        name="talukaId"
                                        value={formData.talukaId}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled><em>Select taluka</em></MenuItem>
                                        {availableTalukas.map((taluka) => (
                                            <MenuItem key={taluka.id} value={taluka.id}>
                                                {taluka.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Box>
                        </Grid>

                        {/* City Name */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 100 }, fontWeight: 500 }}>
                                    City
                                </Typography>
                                <TextField
                                    fullWidth
                                    name="cityName"
                                    placeholder="City name"
                                    value={formData.cityName}
                                    onChange={handleChange}
                                    size="small"
                                    sx={{ bgcolor: 'white' }}
                                />
                            </Box>
                        </Grid>

                        {/* Action Buttons */}
                        <Grid item xs={12}>
                            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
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
                        <Table sx={{ minWidth: 650 }} aria-label="city table">
                            <TableHead>
                                <TableRow sx={{ '& th': { fontWeight: 600, bgcolor: '#f5f5ff', borderBottom: '2px solid #e0e0e0', whiteSpace: 'nowrap' } }}>
                                    <TableCell>City Name</TableCell>
                                    <TableCell>Taluka Name</TableCell>
                                    <TableCell>District Name</TableCell>
                                    <TableCell>State Name</TableCell>
                                    <TableCell>Country Name</TableCell>
                                    <TableCell align="center">Edit</TableCell>
                                    <TableCell align="center">Delete</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredCities
                                    .slice(0, entriesPerPage) // Basic client-side pagination
                                    .map((city) => (
                                        <TableRow key={city.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                            <TableCell component="th" scope="row">{city.cityName}</TableCell>
                                            <TableCell>{city.talukaName}</TableCell>
                                            <TableCell>{city.districtName}</TableCell>
                                            <TableCell>{city.stateName}</TableCell>
                                            <TableCell>{city.countryName}</TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleEdit(city)}
                                                    sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' }, width: 32, height: 32 }}
                                                    aria-label={`Edit ${city.cityName}`}
                                                >
                                                    <Edit fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleDelete(city.id)}
                                                    sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' }, width: 32, height: 32 }}
                                                    aria-label={`Delete ${city.cityName}`}
                                                >
                                                    <Delete fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                {filteredCities.length === 0 && (
                                     <TableRow>
                                         <TableCell colSpan={7} align="center">No cities found.</TableCell>
                                     </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {/* Table Footer Info */}
                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                         <Typography variant="body2" color="text.secondary">
                             Showing 1 to {Math.min(entriesPerPage, filteredCities.length)} of {filteredCities.length} entries
                         </Typography>
                         {/* Consider adding a proper Pagination component here for larger datasets */}
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}