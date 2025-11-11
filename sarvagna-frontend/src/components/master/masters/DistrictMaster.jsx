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
    InputLabel, // Added InputLabel
} from '@mui/material';
import {
    Edit,
    Delete,
    Save,
    Cancel,
    NavigateNext,
} from '@mui/icons-material';
// import * as api from '../../api/apiService'; // Assuming your apiService is here

export default function DistrictMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [formData, setFormData] = useState({
        countryId: '',
        stateId: '',
        districtName: '',
        id: null // To track if editing
    });

    // Data states
    const [countries, setCountries] = useState([]);
    const [states, setStates] = useState([]); // All states fetched initially or filtered
    const [availableStates, setAvailableStates] = useState([]); // Filtered states for dropdown
    const [districts, setDistricts] = useState([]); // Data for the table

    // Fetch initial data
    useEffect(() => {
        fetchCountries();
        fetchDistricts(); // Fetch existing districts for the table
        // Optionally fetch all states here if needed for display, or fetch dynamically
    }, []);

    const fetchCountries = async () => {
        try {
            // Replace with your actual API call
            // const response = await api.getCountries();
            // setCountries(response.data);
             // --- Placeholder Data ---
             setCountries([
                { country_id: 1, country_name: 'India' },
                { country_id: 2, country_name: 'USA' },
             ]);
             // --- End Placeholder ---
        } catch (error) {
            console.error("Failed to fetch countries:", error);
        }
    };

    const fetchStatesByCountry = async (countryId) => {
         try {
            // Replace with your actual API call: e.g., api.getStates({ country_id: countryId })
            // const response = await api.getStates({ country_id: countryId });
            // setAvailableStates(response.data);
            // --- Placeholder Data ---
             const allStates = {
                 1: [{ state_id: 10, state_name: 'Gujarat' }, { state_id: 11, state_name: 'Maharashtra' }],
                 2: [{ state_id: 20, state_name: 'California' }, { state_id: 21, state_name: 'New York' }],
             };
             setAvailableStates(allStates[countryId] || []);
             // --- End Placeholder ---
        } catch (error) {
            console.error("Failed to fetch states for country:", error);
            setAvailableStates([]);
        }
    };

    const fetchDistricts = async () => {
         try {
            // Replace with your actual API call to fetch districts
            // const response = await api.getDistricts();
            // setDistricts(response.data);
             // --- Placeholder Data ---
             setDistricts([
                { id: 1, district_name: 'Ahmedabad', state_name: 'Gujarat', country_name: 'India', state_id: 10, country_id: 1 },
                { id: 2, district_name: 'Mumbai', state_name: 'Maharashtra', country_name: 'India', state_id: 11, country_id: 1 },
             ]);
              // --- End Placeholder ---
        } catch (error) {
            console.error("Failed to fetch districts:", error);
        }
    };


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });

        if (name === 'countryId') {
            setFormData(prev => ({ ...prev, stateId: '' })); // Reset state on country change
            if (value) {
                fetchStatesByCountry(value);
            } else {
                setAvailableStates([]);
            }
        }
    };

    const handleSave = async () => {
        if (!formData.countryId || !formData.stateId || !formData.districtName) {
            alert('Please fill all fields');
            return;
        }

        try {
            if (formData.id) {
                // Update Logic (replace with API call)
                // await api.updateDistrict(formData.id, {
                //     district_name: formData.districtName,
                //     state_id: formData.stateId,
                //     country_id: formData.countryId
                // });
                console.log('Updating:', formData);
                // Update local state for demo
                 setDistricts(districts.map(d => d.id === formData.id ? {
                     ...d,
                     district_name: formData.districtName,
                     state_id: formData.stateId,
                     country_id: formData.countryId,
                     state_name: availableStates.find(s=>s.state_id === formData.stateId)?.state_name || 'N/A', // Update related names
                     country_name: countries.find(c=>c.country_id === formData.countryId)?.country_name || 'N/A'
                 } : d));

            } else {
                // Create Logic (replace with API call)
                // const response = await api.createDistrict({
                //     district_name: formData.districtName,
                //     state_id: formData.stateId,
                //     country_id: formData.countryId
                // });
                console.log('Saving:', formData);
                // Update local state for demo (replace with fetchDistricts())
                 const country = countries.find(c => c.country_id === formData.countryId);
                 const state = availableStates.find(s => s.state_id === formData.stateId);
                 const newDistrict = {
                     id: districts.length + 1, // Use response.data.id in real app
                     district_name: formData.districtName,
                     state_name: state?.state_name || 'N/A',
                     country_name: country?.country_name || 'N/A',
                     state_id: formData.stateId,
                     country_id: formData.countryId
                 };
                 setDistricts([...districts, newDistrict]);
            }
            handleCancel(); // Clear form after save
            // fetchDistricts(); // Re-fetch data from API in real app
        } catch (error) {
            console.error("Failed to save district:", error);
            alert('Failed to save district.');
        }
    };

    const handleCancel = () => {
        setFormData({
            countryId: '',
            stateId: '',
            districtName: '',
            id: null
        });
        setAvailableStates([]);
    };

    const handleEdit = (district) => {
        fetchStatesByCountry(district.country_id).then(() => {
             setFormData({
                countryId: district.country_id,
                stateId: district.state_id,
                districtName: district.district_name,
                id: district.id
            });
        });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this district?')) {
            try {
                // Replace with API call
                // await api.deleteDistrict(id);
                console.log('Deleting:', id);
                setDistricts(districts.filter((d) => d.id !== id)); // Update local state for demo
                // fetchDistricts(); // Re-fetch data from API in real app
            } catch (error) {
                 console.error("Failed to delete district:", error);
                 alert('Failed to delete district.');
            }
        }
    };

    // Filter data for the table based on search query
    const filteredDistricts = districts.filter((district) =>
        district.district_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        district.state_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        district.country_name.toLowerCase().includes(searchQuery.toLowerCase())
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
                <Typography color="text.primary">District</Typography>
            </Breadcrumbs>

            {/* Page Title */}
            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                District
            </Typography>

            {/* Form Card */}
            <Card sx={{ mb: 3, boxShadow: 1 }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}> {/* Responsive Padding */}
                    <Grid container spacing={3}>
                        {/* Country Dropdown */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 100 }, fontWeight: 500 }}>
                                    Country
                                </Typography>
                                <FormControl fullWidth size="small">
                                     <InputLabel id="country-select-label">Select Country</InputLabel>
                                    <Select
                                        labelId="country-select-label"
                                        label="Select Country" // Add label for accessibility
                                        name="countryId"
                                        value={formData.countryId}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled><em>Select Country</em></MenuItem>
                                        {countries.map((country) => (
                                            <MenuItem key={country.country_id} value={country.country_id}>
                                                {country.country_name}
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
                                    <InputLabel id="state-select-label">Select State</InputLabel>
                                    <Select
                                        labelId='state-select-label'
                                        label="Select State" // Add label
                                        name="stateId"
                                        value={formData.stateId}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled><em>Select State</em></MenuItem>
                                        {availableStates.map((state) => (
                                            <MenuItem key={state.state_id} value={state.state_id}>
                                                {state.state_name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Box>
                        </Grid>

                        {/* District Name */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 100 }, fontWeight: 500 }}>
                                    District
                                </Typography>
                                <TextField
                                    fullWidth
                                    name="districtName"
                                    placeholder="District name"
                                    value={formData.districtName}
                                    onChange={handleChange}
                                    size="small"
                                    sx={{ bgcolor: 'white' }}
                                />
                            </Box>
                        </Grid>

                        {/* Action Buttons */}
                         <Grid item xs={12} md={6}> {/* Adjusted grid size */}
                             <Box sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'flex-start', md: 'flex-start'} , mt: { xs: 2, md: 0 } }}> {/* Align left, add margin top on small screens */}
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
                                onChange={(e) => setEntriesPerPage(e.target.value)}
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

                    {/* Data Table */}
                    <TableContainer sx={{ boxShadow: 'none', border: '1px solid #e0e0e0' }}>
                        <Table sx={{ minWidth: 650 }}>
                            <TableHead>
                                <TableRow sx={{ '& th': { fontWeight: 600, bgcolor: '#f5f5f5', borderBottom: '2px solid #e0e0e0' } }}>
                                    <TableCell>District Name</TableCell>
                                    <TableCell>State Name</TableCell>
                                    <TableCell>Country Name</TableCell>
                                    <TableCell align="center">Edit</TableCell>
                                    <TableCell align="center">Delete</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredDistricts
                                    .slice(0, entriesPerPage) // Basic pagination
                                    .map((district) => (
                                        <TableRow key={district.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                            <TableCell>{district.district_name}</TableCell>
                                            <TableCell>{district.state_name}</TableCell>
                                            <TableCell>{district.country_name}</TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleEdit(district)}
                                                    sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' }, width: 32, height: 32 }}
                                                >
                                                    <Edit fontSize="small" />
                                                </IconButton>
                                            </TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleDelete(district.id)}
                                                    sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' }, width: 32, height: 32 }}
                                                >
                                                    <Delete fontSize="small" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {/* Table Footer Info */}
                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                         <Typography variant="body2" color="text.secondary">
                             Showing 1 to {Math.min(entriesPerPage, filteredDistricts.length)} of {filteredDistricts.length} entries
                         </Typography>
                         {/* Add Pagination Component here if needed */}
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}