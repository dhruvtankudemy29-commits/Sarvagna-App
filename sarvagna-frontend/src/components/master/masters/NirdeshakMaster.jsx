// ...existing code...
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
    Paper,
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
const initialRows = [
    {
        id: 1,
        nirdeshakName: 'Ahokbhai Patel',
        mobileNo: '9876543210',
        whatsappNo: '9876543210',
        emailId: 'ahokbhai@example.com',
    },
    {
        id: 2,
        nirdeshakName: 'Ajaybhai Bhatt',
        mobileNo: '9876543211',
        whatsappNo: '9876543211',
        emailId: 'ajaybhai@example.com',
    },
    {
        id: 3,
        nirdeshakName: 'Ajaybhai Raval',
        mobileNo: '9876543212',
        whatsappNo: '9876543212',
        emailId: 'ajaybhai.r@example.com',
    },
];
// --- End Placeholder Data ---

export default function NirdeshakMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [formData, setFormData] = useState({
        nirdeshakName: '',
        mobileNo: '',
        whatsappNo: '',
        emailId: '',
        id: null, // To track if editing
    });
    const [nirdeshaks, setNirdeshaks] = useState(initialRows); // Data for the table
    const [page, setPage] = useState(1);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSave = () => {
        // --- Placeholder Save Logic ---
        if (!formData.nirdeshakName) {
            alert('Please fill Nirdeshak Name');
            return;
        }

        if (formData.id) {
            // Simulate Update
            setNirdeshaks(nirdeshaks.map((n) => (n.id === formData.id ? { ...formData } : n)));
        } else {
            // Simulate Add
            const newNirdeshak = {
                id: nirdeshaks.length > 0 ? Math.max(...nirdeshaks.map((n) => n.id)) + 1 : 1,
                ...formData,
            };
            setNirdeshaks([newNirdeshak, ...nirdeshaks]);
        }

        handleCancel(); // Clear form
        // --- End Placeholder ---
    };

    const handleCancel = () => {
        setFormData({
            nirdeshakName: '',
            mobileNo: '',
            whatsappNo: '',
            emailId: '',
            id: null,
        });
    };

    const handleEdit = (nirdeshak) => {
        // --- Placeholder Edit Logic ---
        setFormData({
            nirdeshakName: nirdeshak.nirdeshakName,
            mobileNo: nirdeshak.mobileNo,
            whatsappNo: nirdeshak.whatsappNo,
            emailId: nirdeshak.emailId,
            id: nirdeshak.id,
        });
        // --- End Placeholder ---
    };

    const handleDelete = (id) => {
        // --- Placeholder Delete Logic ---
        if (window.confirm('Are you sure you want to delete this nirdeshak?')) {
            setNirdeshaks(nirdeshaks.filter((n) => n.id !== id));
        }
        // --- End Placeholder ---
    };

    const handlePageChange = (event, newPage) => {
        setPage(newPage);
    };

    // Filter data for the table based on search query
    const filteredNirdeshaks = nirdeshaks.filter(
        (n) =>
            n.nirdeshakName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            n.mobileNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
            n.emailId.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Paginate data
    const paginatedNirdeshaks = filteredNirdeshaks.slice(
        (page - 1) * entriesPerPage,
        page * entriesPerPage
    );

    // Reusable Form Row Component
    const FormRow = ({ label, children }) => (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                flexWrap: { xs: 'wrap', sm: 'nowrap' },
                mb: 2,
            }}
        >
            <Typography
                sx={{
                    minWidth: { xs: '100%', sm: 120 },
                    fontWeight: 500,
                }}
            >
                {label}
            </Typography>
            {children}
        </Box>
    );

    return (
        <Box
            sx={{
                p: { xs: 1, sm: 2, md: 3 },
            }}
        >
            {/* Breadcrumbs */}
            <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 2 }}>
                <Link
                    component="button"
                    variant="body1"
                    onClick={onBack}
                    sx={{
                        color: 'primary.main',
                        textDecoration: 'none',
                        '&:hover': { textDecoration: 'underline' },
                    }}
                >
                    Home
                </Link>
                <Link
                    component="button"
                    variant="body1"
                    onClick={onBack}
                    sx={{
                        color: 'primary.main',
                        textDecoration: 'none',
                        '&:hover': { textDecoration: 'underline' },
                    }}
                >
                    Master
                </Link>
                <Typography color="text.primary">Nirdeshak</Typography>
            </Breadcrumbs>

            {/* Page Title */}
            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                Nirdeshak
            </Typography>

            {/* Form Card */}
            <Card sx={{ mb: 3, boxShadow: 1, overflow: 'visible' }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
                    <Grid container spacing={4}>
                        {/* Left Column */}
                        <Grid item xs={12} md={6}>
                            <FormRow label="Nirdeshak Name">
                                <TextField
                                    fullWidth
                                    name="nirdeshakName"
                                    placeholder="Nirdeshak name"
                                    value={formData.nirdeshakName}
                                    onChange={handleChange}
                                    size="small"
                                    sx={{ bgcolor: 'white' }}
                                />
                            </FormRow>
                            <FormRow label="Whatsapp No">
                                <TextField
                                    fullWidth
                                    name="whatsappNo"
                                    placeholder="Whatsapp no"
                                    value={formData.whatsappNo}
                                    onChange={handleChange}
                                    size="small"
                                    sx={{ bgcolor: 'white' }}
                                />
                            </FormRow>
                        </Grid>

                        {/* Right Column */}
                        <Grid item xs={12} md={6}>
                            <FormRow label="Mobile No">
                                <TextField
                                    fullWidth
                                    name="mobileNo"
                                    placeholder="Mobile no"
                                    value={formData.mobileNo}
                                    onChange={handleChange}
                                    size="small"
                                    sx={{ bgcolor: 'white' }}
                                />
                            </FormRow>
                            <FormRow label="Email Id">
                                <TextField
                                    fullWidth
                                    name="emailId"
                                    placeholder="Email id"
                                    value={formData.emailId}
                                    onChange={handleChange}
                                    size="small"
                                    type="email"
                                    sx={{ bgcolor: 'white' }}
                                />
                            </FormRow>
                        </Grid>

                        {/* Action Buttons */}
                        <Grid item xs={12}>
                            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                                <Button
                                    variant="contained"
                                    startIcon={<Save />}
                                    onClick={handleSave}
                                    sx={{
                                        bgcolor: '#7c4dff',
                                        '&:hover': { bgcolor: '#651fff' },
                                        textTransform: 'none',
                                        px: 3,
                                    }}
                                >
                                    {formData.id ? 'Update' : 'Save'}
                                </Button>
                                <Button
                                    variant="contained"
                                    startIcon={<Cancel />}
                                    onClick={handleCancel}
                                    sx={{
                                        bgcolor: '#616161',
                                        '&:hover': { bgcolor: '#424242' },
                                        textTransform: 'none',
                                        px: 3,
                                    }}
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
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            mb: 2,
                            flexWrap: 'wrap',
                            gap: 2,
                        }}
                    >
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
                        <Table sx={{ minWidth: 650 }} aria-label="nirdeshak table">
                            <TableHead>
                                <TableRow
                                    sx={{
                                        '& th': {
                                            fontWeight: 600,
                                            bgcolor: '#f5f5ff',
                                            borderBottom: '2px solid #e0e0e0',
                                            whiteSpace: 'nowrap',
                                        },
                                    }}
                                >
                                    <TableCell>Nirdeshak Name</TableCell>
                                    <TableCell>Mobile No</TableCell>
                                    <TableCell>Whatsapp No</TableCell>
                                    <TableCell>Email Id</TableCell>
                                    <TableCell align="center">Edit</TableCell>
                                    <TableCell align="center">Delete</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {paginatedNirdeshaks.map((nirdeshak) => (
                                    <TableRow
                                        key={nirdeshak.id}
                                        hover
                                        sx={{
                                            '&:last-child td, &:last-child th': { border: 0 },
                                        }}
                                    >
                                        <TableCell component="th" scope="row">
                                            {nirdeshak.nirdeshakName}
                                        </TableCell>
                                        <TableCell>{nirdeshak.mobileNo}</TableCell>
                                        <TableCell>{nirdeshak.whatsappNo}</TableCell>
                                        <TableCell>{nirdeshak.emailId}</TableCell>
                                        <TableCell align="center">
                                            <IconButton
                                                size="small"
                                                onClick={() => handleEdit(nirdeshak)}
                                                sx={{
                                                    bgcolor: '#FFA726',
                                                    color: 'white',
                                                    '&:hover': { bgcolor: '#FB8C00' },
                                                    width: 32,
                                                    height: 32,
                                                }}
                                                aria-label={`Edit ${nirdeshak.nirdeshakName}`}
                                            >
                                                <Edit fontSize="inherit" />
                                            </IconButton>
                                        </TableCell>
                                        <TableCell align="center">
                                            <IconButton
                                                size="small"
                                                onClick={() => handleDelete(nirdeshak.id)}
                                                sx={{
                                                    bgcolor: '#EF5350',
                                                    color: 'white',
                                                    '&:hover': { bgcolor: '#E53935' },
                                                    width: 32,
                                                    height: 32,
                                                }}
                                                aria-label={`Delete ${nirdeshak.nirdeshakName}`}
                                            >
                                                <Delete fontSize="inherit" />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                ))}

                                {filteredNirdeshaks.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={6} align="center">
                                            No nirdeshaks found.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {/* Table Footer Info & Pagination */}
                    <Box
                        sx={{
                            mt: 2,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: 2,
                        }}
                    >
                        <Typography variant="body2" color="text.secondary">
                            Showing{' '}
                            {filteredNirdeshaks.length === 0 ? 0 : (page - 1) * entriesPerPage + 1} to{' '}
                            {Math.min(page * entriesPerPage, filteredNirdeshaks.length)} of{' '}
                            {filteredNirdeshaks.length} entries
                        </Typography>
                        <Pagination
                            count={Math.ceil(filteredNirdeshaks.length / entriesPerPage)}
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