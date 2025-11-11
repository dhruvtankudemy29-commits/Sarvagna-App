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
    FormControl,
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
const countries = [
    { id: 1, name: 'India' },
    { id: 2, name: 'United Arab Emirates (UAE)' },
];

const regions = [
    { id: 1, name: 'B - Uttar Gujarat' },
    { id: 2, name: 'W - Foreign Countries - Not US, UK, Africa' },
];

const mandirTypes = [
    'Shikharbadh',
    'Hari Mandir',
];

const initialRows = [
    { id: 1, mandirName: 'Abu Dhabi', mandirType: 'Shikharbadh', regionName: 'W - Foreign Countries - Not US, UK, Africa', countryName: 'United Arab Emirates (UAE)', countryId: 2, regionId: 2 },
    { id: 2, mandirName: 'Ahmedabad', mandirType: 'Shikharbadh', regionName: 'B - Uttar Gujarat', countryName: 'India', countryId: 1, regionId: 1 },
];
// --- End Placeholder Data ---

export default function MandirMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [formData, setFormData] = useState({
        countryId: '',
        regionId: '',
        mandirType: '',
        mandirName: '',
        id: null // To track if editing
    });
    const [mandirs, setMandirs] = useState(initialRows); // Data for the table

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSave = () => {
        // --- Placeholder Save Logic ---
        if (!formData.countryId || !formData.regionId || !formData.mandirType || !formData.mandirName) {
            alert('Please fill all fields');
            return;
        }
        console.log('Simulating Save:', formData);

        const country = countries.find(c => c.id === formData.countryId);
        const region = regions.find(r => r.id === formData.regionId);

        if (formData.id) { // Simulate Update
            setMandirs(mandirs.map(m => m.id === formData.id ? {
                ...m,
                mandirName: formData.mandirName,
                mandirType: formData.mandirType,
                regionName: region?.name || 'N/A',
                countryName: country?.name || 'N/A',
                countryId: formData.countryId,
                regionId: formData.regionId,
            } : m));
        } else { // Simulate Add
            const newMandir = {
                id: mandirs.length > 0 ? Math.max(...mandirs.map(m => m.id)) + 1 : 1,
                mandirName: formData.mandirName,
                mandirType: formData.mandirType,
                regionName: region?.name || 'N/A',
                countryName: country?.name || 'N/A',
                countryId: formData.countryId,
                regionId: formData.regionId,
            };
            setMandirs([...mandirs, newMandir]);
        }
        handleCancel(); // Clear form
        // --- End Placeholder ---
    };

    const handleCancel = () => {
        setFormData({
            countryId: '',
            regionId: '',
            mandirType: '',
            mandirName: '',
            id: null
        });
    };

    const handleEdit = (mandir) => {
        // --- Placeholder Edit Logic ---
        console.log('Simulating Edit - Loading data into form:', mandir);
        setFormData({
            countryId: mandir.countryId,
            regionId: mandir.regionId,
            mandirType: mandir.mandirType,
            mandirName: mandir.mandirName,
            id: mandir.id
        });
        // --- End Placeholder ---
    };

    const handleDelete = (id) => {
        // --- Placeholder Delete Logic ---
        if (window.confirm('Are you sure you want to delete this mandir?')) {
            console.log('Simulating Delete:', id);
            setMandirs(mandirs.filter((m) => m.id !== id));
        }
        // --- End Placeholder ---
    };

    // Filter data for the table based on search query
    const filteredMandirs = mandirs.filter((mandir) =>
        mandir.mandirName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mandir.mandirType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mandir.regionName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mandir.countryName.toLowerCase().includes(searchQuery.toLowerCase())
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
                <Typography color="text.primary">Mandir</Typography>
            </Breadcrumbs>

            {/* Page Title */}
            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                Mandir
            </Typography>

            {/* Form Card */}
            <Card sx={{ mb: 3, boxShadow: 1, overflow: 'visible' }}> {/* Ensure dropdown isn't clipped */}
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}> {/* Responsive Padding */}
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

                        {/* Region Dropdown */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 100 }, fontWeight: 500 }}>
                                    Region
                                </Typography>
                                <FormControl fullWidth size="small">
                                    <Select
                                        name="regionId"
                                        value={formData.regionId}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled><em>Select Region</em></MenuItem>
                                        {regions.map((region) => (
                                            <MenuItem key={region.id} value={region.id}>
                                                {region.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Box>
                        </Grid>

                        {/* Mandir Type Dropdown */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 100 }, fontWeight: 500 }}>
                                    Mandir Type
                                </Typography>
                                <FormControl fullWidth size="small">
                                    <Select
                                        name="mandirType"
                                        value={formData.mandirType}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled><em>Select Type</em></MenuItem>
                                        {mandirTypes.map((type) => (
                                            <MenuItem key={type} value={type}>
                                                {type}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Box>
                        </Grid>

                        {/* Mandir Name */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 100 }, fontWeight: 500 }}>
                                    Mandir Name
                                </Typography>
                                <TextField
                                    fullWidth
                                    name="mandirName"
                                    placeholder="Mandir name"
                                    value={formData.mandirName}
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
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}> {/* Responsive Padding */}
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
                        <Table sx={{ minWidth: 650 }} aria-label="mandir table">
                            <TableHead>
                                <TableRow sx={{ '& th': { fontWeight: 600, bgcolor: '#f5f5f5', borderBottom: '2px solid #e0e0e0', whiteSpace: 'nowrap' } }}>
                                    <TableCell>Mandir Name</TableCell>
                                    <TableCell>Mandir Type</TableCell>
                                    <TableCell>Region Name</TableCell>
                                    <TableCell>Country Name</TableCell>
                                    <TableCell align="center">Edit</TableCell>
                                    <TableCell align="center">Delete</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredMandirs
                                    .slice(0, entriesPerPage) // Basic client-side pagination
                                    .map((mandir) => (
                                        <TableRow key={mandir.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                            <TableCell>{mandir.mandirName}</TableCell>
                                            <TableCell>{mandir.mandirType}</TableCell>
                                            <TableCell>{mandir.regionName}</TableCell>
                                            <TableCell>{mandir.countryName}</TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleEdit(mandir)}
                                                    sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' }, width: 32, height: 32 }}
                                                    aria-label={`Edit ${mandir.mandirName}`}
                                                >
                                                    <Edit fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleDelete(mandir.id)}
                                                    sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' }, width: 32, height: 32 }}
                                                    aria-label={`Delete ${mandir.mandirName}`}
                                                >
                                                    <Delete fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                {filteredMandirs.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={6} align="center">No mandirs found.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {/* Table Footer Info */}
                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="body2" color="text.secondary">
                            Showing 1 to {Math.min(entriesPerPage, filteredMandirs.length)} of {filteredMandirs.length} entries
                        </Typography>
                        {/* Consider adding a proper Pagination component here for larger datasets */}
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}