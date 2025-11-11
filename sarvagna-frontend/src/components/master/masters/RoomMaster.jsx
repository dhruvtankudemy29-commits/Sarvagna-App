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
    // Pagination,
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
    { id: 1, roomNo: '302', occupancy: 6 },
    { id: 2, roomNo: '303', occupancy: 6 },
    { id: 3, roomNo: '304', occupancy: 6 },
];
// --- End Placeholder Data ---

export default function RoomMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [formData, setFormData] = useState({
        roomNo: '',
        occupancy: '',
        id: null // To track if editing
    });
    const [rooms, setRooms] = useState(initialRows); // Data for the table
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
        if (!formData.roomNo || !formData.occupancy) {
            alert('Please fill all fields');
            return;
        }
        console.log('Simulating Save:', formData);

        if (formData.id) { // Simulate Update
            setRooms(rooms.map(r => r.id === formData.id ? { ...formData } : r));
        } else { // Simulate Add
            const newRoom = {
                id: rooms.length > 0 ? Math.max(...rooms.map(r => r.id)) + 1 : 1,
                ...formData
            };
            setRooms([newRoom, ...rooms]);
        }
        handleCancel(); // Clear form
        // --- End Placeholder ---
    };

    const handleCancel = () => {
        setFormData({
            roomNo: '',
            occupancy: '',
            id: null
        });
    };

    const handleEdit = (room) => {
        // --- Placeholder Edit Logic ---
        console.log('Simulating Edit - Loading data into form:', room);
        setFormData({
            roomNo: room.roomNo,
            occupancy: room.occupancy,
            id: room.id
        });
        // --- End Placeholder ---
    };

    const handleDelete = (id) => {
        // --- Placeholder Delete Logic ---
        if (window.confirm('Are you sure you want to delete this room?')) {
            console.log('Simulating Delete:', id);
            setRooms(rooms.filter((r) => r.id !== id));
        }
        // --- End Placeholder ---
    };

    // const handlePageChange = (event, newPage) => {
    //     setPage(newPage);
    // };

    // Filter data for the table based on search query
    const filteredRooms = rooms.filter((room) =>
        room.roomNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(room.occupancy).includes(searchQuery)
    );

    // Paginate data
    const paginatedRooms = filteredRooms.slice(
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
                <Typography color="text.primary">Room</Typography>
            </Breadcrumbs>

            {/* Page Title */}
            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                Room
            </Typography>

            {/* Form Card */}
            <Card sx={{ mb: 3, boxShadow: 1, overflow: 'visible' }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
                    <Grid container spacing={4}>
                        {/* Left Column */}
                        <Grid item xs={12} md={6}>
                            <FormRow label="Room No">
                                <TextField
                                    fullWidth
                                    name="roomNo"
                                    placeholder="Room no"
                                    value={formData.roomNo}
                                    onChange={handleChange}
                                    size="small"
                                    sx={{ bgcolor: 'white' }}
                                />
                            </FormRow>
                        </Grid>
                        
                        {/* Right Column */}
                        <Grid item xs={12} md={6}>
                            <FormRow label="No of Occupancy">
                                <TextField
                                    fullWidth
                                    name="occupancy"
                                    placeholder="No of occupancy"
                                    value={formData.occupancy}
                                    onChange={handleChange}
                                    size="small"
                                    type="number"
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
                                onChange={(e) => setSearchQuery(e.target.value)}
                                sx={{ minWidth: 200 }}
                            />
                        </Box>
                    </Box>

                    {/* Data Table */}
                    <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid #e0e0e0' }}>
                        <Table sx={{ minWidth: 650 }} aria-label="room table">
                            <TableHead>
                                <TableRow sx={{ '& th': { fontWeight: 600, bgcolor: '#f5f5ff', borderBottom: '2px solid #e0e0e0', whiteSpace: 'nowrap' } }}>
                                    <TableCell>Room No</TableCell>
                                    <TableCell>No of occupancy</TableCell>
                                    <TableCell align="center">Edit</TableCell>
                                    <TableCell align="center">Delete</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {paginatedRooms
                                    .map((room) => (
                                        <TableRow key={room.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                            <TableCell component="th" scope="row">{room.roomNo}</TableCell>
                                            <TableCell>{room.occupancy}</TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleEdit(room)}
                                                    sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' }, width: 32, height: 32 }}
                                                    aria-label={`Edit ${room.roomNo}`}
                                                >
                                                    <Edit fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                            <TableCell align="center">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleDelete(room.id)}
                                                    sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' }, width: 32, height: 32 }}
                                                    aria-label={`Delete ${room.roomNo}`}
                                                >
                                                    <Delete fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                {filteredRooms.length === 0 && (
                                     <TableRow>
                                         <TableCell colSpan={4} align="center">No rooms found.</TableCell>
                                     </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {/* Table Footer Info & Pagination */}
                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                         <Typography variant="body2" color="text.secondary">
                             Showing {(page - 1) * entriesPerPage + 1} to {Math.min(page * entriesPerPage, filteredRooms.length)} of {filteredRooms.length} entries
                         </Typography>
                         {/* Pagination component is not in the screenshot, but added for consistency */}
                         {/* <Pagination
                            count={Math.ceil(filteredRooms.length / entriesPerPage)}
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