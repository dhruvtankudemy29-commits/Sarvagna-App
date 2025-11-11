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
const cities = [
    { id: 1, name: 'Rajkot', taluka: 'Rajkot', district: 'Rajkot', state: 'Gujarat', country: 'India' },
    { id: 2, name: 'Ahmedabad', taluka: 'Ahmedabad City', district: 'Ahmedabad', state: 'Gujarat', country: 'India' },
    { id: 3, name: 'Mumbai', taluka: 'Mumbai', district: 'Mumbai City', state: 'Maharashtra', country: 'India' },
];

const initialRows = [
    { id: 1, areaName: '150ft Ring Road', cityName: 'Rajkot', cityId: 1 },
    { id: 2, areaName: 'Maninagar', cityName: 'Ahmedabad', cityId: 2 },
    { id: 3, areaName: 'Andheri', cityName: 'Mumbai', cityId: 3 },
];
// --- End Placeholder Data ---

export default function CityAreaMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [formData, setFormData] = useState({
        cityId: '',
        areaName: '',
        id: null // To track if editing
    });
    const [cityDetails, setCityDetails] = useState({
        taluka: '',
        district: '',
        state: '',
        country: '',
    });
    const [areas, setAreas] = useState(initialRows); // Data for the table

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));

        if (name === 'cityId') {
            const selectedCity = cities.find(c => c.id === value);
            if (selectedCity) {
                setCityDetails({
                    taluka: selectedCity.taluka,
                    district: selectedCity.district,
                    state: selectedCity.state,
                    country: selectedCity.country,
                });
            } else {
                setCityDetails({ taluka: '', district: '', state: '', country: '' });
            }
        }
    };

    const handleSave = () => {
        // --- Placeholder Save Logic ---
        if (!formData.cityId || !formData.areaName) {
            alert('Please select a City and enter an Area Name');
            return;
        }
        console.log('Simulating Save:', formData);

        const city = cities.find(c => c.id === formData.cityId);

        if (formData.id) { // Simulate Update
            setAreas(areas.map(a => a.id === formData.id ? {
                ...a,
                areaName: formData.areaName,
                cityName: city?.name || 'N/A',
                cityId: formData.cityId,
            } : a));
        } else { // Simulate Add
            const newArea = {
                id: areas.length > 0 ? Math.max(...areas.map(a => a.id)) + 1 : 1,
                areaName: formData.areaName,
                cityName: city?.name || 'N/A',
                cityId: formData.cityId,
            };
            setAreas([...areas, newArea]);
        }
        handleCancel(); // Clear form
        // --- End Placeholder ---
    };

    const handleCancel = () => {
        setFormData({
            cityId: '',
            areaName: '',
            id: null
        });
        setCityDetails({
            taluka: '',
            district: '',
            state: '',
            country: '',
        });
    };

    const handleEdit = (area) => {
        // --- Placeholder Edit Logic ---
        console.log('Simulating Edit - Loading data into form:', area);
        
        const selectedCity = cities.find(c => c.id === area.cityId);
        if (selectedCity) {
            setCityDetails({
                taluka: selectedCity.taluka,
                district: selectedCity.district,
                state: selectedCity.state,
                country: selectedCity.country,
            });
        }
        
        setFormData({
            cityId: area.cityId,
            areaName: area.areaName,
            id: area.id
        });
        // --- End Placeholder ---
    };

    const handleDelete = (id) => {
        // --- Placeholder Delete Logic ---
        if (window.confirm('Are you sure you want to delete this city area?')) {
            console.log('Simulating Delete:', id);
            setAreas(areas.filter((a) => a.id !== id));
        }
        // --- End Placeholder ---
    };

    // Filter data for the table based on search query
    const filteredAreas = areas.filter((area) =>
        area.areaName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        area.cityName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Reusable component for displaying derived data
    const DetailDisplay = ({ label, value }) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minHeight: '40px' /* Align with inputs */ }}>
            <Typography sx={{ minWidth: { xs: '100%', sm: 80 }, fontWeight: 500 }}>
                {label}:
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 500, color: 'text.secondary' }}>
                {value || '...'}
            </Typography>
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
                <Typography color="text.primary">City Area</Typography>
            </Breadcrumbs>

            {/* Page Title */}
            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                City Area
            </Typography>

            {/* Form Card */}
            <Card sx={{ mb: 3, boxShadow: 1, overflow: 'visible' }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
                    <Grid container spacing={3} alignItems="center">
                        {/* City Dropdown */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 100 }, fontWeight: 500 }}>
                                    City
                                </Typography>
                                <FormControl fullWidth size="small">
                                    <Select
                                        name="cityId"
                                        value={formData.cityId}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled><em>Select city</em></MenuItem>
                                        {cities.map((city) => (
                                            <MenuItem key={city.id} value={city.id}>
                                                {city.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Box>
                        </Grid>

                        {/* Area Name */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 100 }, fontWeight: 500 }}>
                                    Area
                                </Typography>
                                <TextField
                                    fullWidth
                                    name="areaName"
                                    placeholder="Area name"
                                    value={formData.areaName}
                                    onChange={handleChange}
                                    size="small"
                                    sx={{ bgcolor: 'white' }}
                                />
                            </Box>
                        </Grid>
                        
                        {/* Derived Data Display */}
                        <Grid item xs={6} md={3}>
                            <DetailDisplay label="Taluka" value={cityDetails.taluka} />
                        </Grid>
                        <Grid item xs={6} md={3}>
                            <DetailDisplay label="District" value={cityDetails.district} />
                        </Grid>
                        <Grid item xs={6} md={3}>
                            <DetailDisplay label="State" value={cityDetails.state} />
                        </Grid>
                        <Grid item xs={6} md={3}>
                            <DetailDisplay label="Country" value={cityDetails.country} />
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
                        <Table sx={{ minWidth: 650 }} aria-label="city area table">
                            <TableHead>
                                <TableRow sx={{ '& th': { fontWeight: 600, bgcolor: '#f5f5ff', borderBottom: '2px solid #e0e0e0', whiteSpace: 'nowrap' } }}>
                                    <TableCell>Area</TableCell>
                                    <TableCell>City</TableCell>
                                    <TableCell align="center">Edit</TableCell>
                                    <TableCell align="center">Delete</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredAreas
                                    .slice(0, entriesPerPage) // Basic client-side pagination
                                    .map((area) => (
                                        <TableRow key={area.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                            <TableCell component="th" scope="row">{area.areaName}</TableCell>
                                            <TableCell>{area.cityName}</TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleEdit(area)}
                                                    sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' }, width: 32, height: 32 }}
                                                    aria-label={`Edit ${area.areaName}`}
                                                >
                                                    <Edit fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleDelete(area.id)}
                                                    sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' }, width: 32, height: 32 }}
                                                     aria-label={`Delete ${area.areaName}`}
                                                >
                                                    <Delete fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                {filteredAreas.length === 0 && (
                                     <TableRow>
                                         <TableCell colSpan={4} align="center">No areas found.</TableCell>
                                     </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {/* Table Footer Info */}
                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                         <Typography variant="body2" color="text.secondary">
                             Showing 1 to {Math.min(entriesPerPage, filteredAreas.length)} of {filteredAreas.length} entries
                         </Typography>
                         {/* Consider adding a proper Pagination component here for larger datasets */}
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}