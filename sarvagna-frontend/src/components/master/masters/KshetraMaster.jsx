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
const regions = [
    { id: 1, name: 'C - Charotar' },
    { id: 2, name: 'E - Dakshin Gujarat' },
    { id: 3, name: 'B - Uttar Gujarat' },
];
const mandirs = [
    { id: 1, name: 'Anand' },
    { id: 2, name: 'Nadiad' },
    { id: 3, name: 'Amalner' },
];
const sants = [
    { id: 1, name: 'Vednayan Swami' },
    { id: 2, name: 'Dharmanilay Swami' },
    { id: 3, name: 'Yogisneh Swami' },
];
const nirdeshaks = [
    { id: 1, name: 'Hardeepbhai Patel' },
    { id: 2, name: 'Shrirambhai Patil' },
    { id: 3, name: 'Vipulbhai Patel' },
];

const initialRows = [
    { id: 1, kshetraName: 'Adas', kshetraCode: '322', regionName: 'C - Charotar', mandirName: 'Anand', santNirdeshakName: 'Vednayan Swami', nirdeshakName: 'Hardeepbhai Patel', regionId: 1, mandirId: 1, santId: 1, nirdeshakId: 1 },
    { id: 2, kshetraName: 'Alindra', kshetraCode: '409', regionName: 'C - Charotar', mandirName: 'Nadiad', santNirdeshakName: 'Dharmanilay Swami', nirdeshakName: 'Shrirambhai Patil', regionId: 1, mandirId: 2, santId: 2, nirdeshakId: 2 },
    { id: 3, kshetraName: 'Amalner', kshetraCode: '236', regionName: 'E - Dakshin Gujarat', mandirName: 'Amalner', santNirdeshakName: 'Yogisneh Swami', nirdeshakName: 'Vipulbhai Patel', regionId: 2, mandirId: 3, santId: 3, nirdeshakId: 3 },
    // Add more rows as needed...
];
// --- End Placeholder Data ---

export default function KshetraMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [formData, setFormData] = useState({
        kshetraName: '',
        kshetraCode: '',
        regionId: '',
        mandirId: '',
        santNirdeshakId: '',
        nirdeshakId: '',
        id: null // To track if editing
    });
    const [kshetras, setKshetras] = useState(initialRows); // Data for the table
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
        if (!formData.kshetraName || !formData.regionId || !formData.mandirId || !formData.santNirdeshakId || !formData.nirdeshakId) {
            alert('Please fill all fields');
            return;
        }
        console.log('Simulating Save:', formData);

        const region = regions.find(r => r.id === formData.regionId);
        const mandir = mandirs.find(m => m.id === formData.mandirId);
        const sant = sants.find(s => s.id === formData.santNirdeshakId);
        const nirdeshak = nirdeshaks.find(n => n.id === formData.nirdeshakId);

        if (formData.id) { // Simulate Update
            setKshetras(kshetras.map(k => k.id === formData.id ? {
                ...k,
                kshetraName: formData.kshetraName,
                kshetraCode: formData.kshetraCode,
                regionName: region?.name,
                mandirName: mandir?.name,
                santNirdeshakName: sant?.name,
                nirdeshakName: nirdeshak?.name,
                regionId: formData.regionId,
                mandirId: formData.mandirId,
                santId: formData.santNirdeshakId,
                nirdeshakId: formData.nirdeshakId,
            } : k));
        } else { // Simulate Add
            const newKshetra = {
                id: kshetras.length > 0 ? Math.max(...kshetras.map(k => k.id)) + 1 : 1,
                kshetraName: formData.kshetraName,
                kshetraCode: formData.kshetraCode,
                regionName: region?.name,
                mandirName: mandir?.name,
                santNirdeshakName: sant?.name,
                nirdeshakName: nirdeshak?.name,
                regionId: formData.regionId,
                mandirId: formData.mandirId,
                santId: formData.santNirdeshakId,
                nirdeshakId: formData.nirdeshakId,
            };
            setKshetras([newKshetra, ...kshetras]);
        }
        handleCancel(); // Clear form
        // --- End Placeholder ---
    };

    const handleCancel = () => {
        setFormData({
            kshetraName: '',
            kshetraCode: '',
            regionId: '',
            mandirId: '',
            santNirdeshakId: '',
            nirdeshakId: '',
            id: null
        });
    };

    const handleEdit = (kshetra) => {
        // --- Placeholder Edit Logic ---
        console.log('Simulating Edit - Loading data into form:', kshetra);
        setFormData({
            kshetraName: kshetra.kshetraName,
            kshetraCode: kshetra.kshetraCode,
            regionId: kshetra.regionId,
            mandirId: kshetra.mandirId,
            santNirdeshakId: kshetra.santId,
            nirdeshakId: kshetra.nirdeshakId,
            id: kshetra.id
        });
        // --- End Placeholder ---
    };

    const handleDelete = (id) => {
        // --- Placeholder Delete Logic ---
        if (window.confirm('Are you sure you want to delete this kshetra?')) {
            console.log('Simulating Delete:', id);
            setKshetras(kshetras.filter((k) => k.id !== id));
        }
        // --- End Placeholder ---
    };
    
    const handlePageChange = (event, newPage) => {
        setPage(newPage);
    };

    // Filter data for the table based on search query
    const filteredKshetras = kshetras.filter((k) =>
        k.kshetraName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        k.kshetraCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        k.regionName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        k.mandirName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        k.santNirdeshakName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        k.nirdeshakName.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    // Paginate data
    const paginatedKshetras = filteredKshetras.slice(
        (page - 1) * entriesPerPage,
        page * entriesPerPage
    );

    // Reusable Form Row Component
    const FormRow = ({ label, children }) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' }, mb: 2 }}>
            <Typography sx={{ minWidth: { xs: '100%', sm: 120 }, fontWeight: 500 }}>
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
                <Typography color="text.primary">Kshetra</Typography>
            </Breadcrumbs>

            {/* Page Title */}
            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                Kshetra
            </Typography>

            {/* Form Card */}
            <Card sx={{ mb: 3, boxShadow: 1, overflow: 'visible' }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
                    <Grid container spacing={4}>
                        {/* Left Column */}
                        <Grid item xs={12} md={6}>
                            <FormRow label="Name">
                                <TextField
                                    fullWidth
                                    name="kshetraName"
                                    placeholder="Kshetra name"
                                    value={formData.kshetraName}
                                    onChange={handleChange}
                                    size="small"
                                    sx={{ bgcolor: 'white' }}
                                />
                            </FormRow>
                            <FormRow label="Region">
                                <FormControl fullWidth size="small">
                                    <Select
                                        name="regionId"
                                        value={formData.regionId}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled><em>-- Select Region --</em></MenuItem>
                                        {regions.map((region) => (
                                            <MenuItem key={region.id} value={region.id}>
                                                {region.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </FormRow>
                            <FormRow label="Sant Nirdeshak">
                                <FormControl fullWidth size="small">
                                    <Select
                                        name="santNirdeshakId"
                                        value={formData.santNirdeshakId}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled><em>-- Select sant nirdeshak --</em></MenuItem>
                                        {sants.map((sant) => (
                                            <MenuItem key={sant.id} value={sant.id}>
                                                {sant.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </FormRow>
                        </Grid>
                        
                        {/* Right Column */}
                        <Grid item xs={12} md={6}>
                            <FormRow label="Kshetra Code">
                                <TextField
                                    fullWidth
                                    name="kshetraCode"
                                    placeholder="Kshetra code"
                                    value={formData.kshetraCode}
                                    onChange={handleChange}
                                    size="small"
                                    sx={{ bgcolor: 'white' }}
                                />
                            </FormRow>
                            <FormRow label="Mandir">
                                <FormControl fullWidth size="small">
                                    <Select
                                        name="mandirId"
                                        value={formData.mandirId}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled><em>-- Select mandir --</em></MenuItem>
                                        {mandirs.map((mandir) => (
                                            <MenuItem key={mandir.id} value={mandir.id}>
                                                {mandir.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </FormRow>
                            <FormRow label="Nirdeshak">
                                <FormControl fullWidth size="small">
                                    <Select
                                        name="nirdeshakId"
                                        value={formData.nirdeshakId}
                                        onChange={handleChange}
                                        displayEmpty
                                        sx={{ bgcolor: 'white' }}
                                    >
                                        <MenuItem value="" disabled><em>-- Select nirdeshak --</em></MenuItem>
                                        {nirdeshaks.map((nirdeshak) => (
                                            <MenuItem key={nirdeshak.id} value={nirdeshak.id}>
                                                {nirdeshak.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </FormRow>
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
                                onChange={(e) => setSearchQuery(e.target.value)}
                                sx={{ minWidth: 200 }}
                            />
                        </Box>
                    </Box>

                    {/* Data Table */}
                    <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid #e0e0e0' }}>
                        <Table sx={{ minWidth: 650 }} aria-label="kshetra table">
                            <TableHead>
                                <TableRow sx={{ '& th': { fontWeight: 600, bgcolor: '#f5f5ff', borderBottom: '2px solid #e0e0e0', whiteSpace: 'nowrap' } }}>
                                    <TableCell>Kshetra Name</TableCell>
                                    <TableCell>Kshetra Code</TableCell>
                                    <TableCell>Region Name</TableCell>
                                    <TableCell>Mandir Name</TableCell>
                                    <TableCell>Sant Nirdeshak Name</TableCell>
                                    <TableCell>Nirdeshak Name</TableCell>
                                    <TableCell align="center">Edit</TableCell>
                                    <TableCell align="center">Delete</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {paginatedKshetras
                                    .map((kshetra) => (
                                        <TableRow key={kshetra.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                            <TableCell component="th" scope="row">{kshetra.kshetraName}</TableCell>
                                            <TableCell>{kshetra.kshetraCode}</TableCell>
                                            <TableCell>{kshetra.regionName}</TableCell>
                                            <TableCell>{kshetra.mandirName}</TableCell>
                                            <TableCell>{kshetra.santNirdeshakName}</TableCell>
                                            <TableCell>{kshetra.nirdeshakName}</TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleEdit(kshetra)}
                                                    sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' }, width: 32, height: 32 }}
                                                    aria-label={`Edit ${kshetra.kshetraName}`}
                                                >
                                                    <Edit fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleDelete(kshetra.id)}
                                                    sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' }, width: 32, height: 32 }}
                                                    aria-label={`Delete ${kshetra.kshetraName}`}
                                                >
                                                    <Delete fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                {filteredKshetras.length === 0 && (
                                     <TableRow>
                                         <TableCell colSpan={8} align="center">No kshetras found.</TableCell>
                                     </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {/* Table Footer Info & Pagination */}
                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                         <Typography variant="body2" color="text.secondary">
                             Showing {(page - 1) * entriesPerPage + 1} to {Math.min(page * entriesPerPage, filteredKshetras.length)} of {filteredKshetras.length} entries
                         </Typography>
                         <Pagination
                            count={Math.ceil(filteredKshetras.length / entriesPerPage)}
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