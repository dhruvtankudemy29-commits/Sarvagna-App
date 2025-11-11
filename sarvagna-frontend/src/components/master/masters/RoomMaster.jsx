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
    Grid,
    Breadcrumbs,
    Link,
    Paper,
    CircularProgress,
} from '@mui/material';
import {
    Edit,
    Delete,
    Save,
    Cancel,
    NavigateNext,
} from '@mui/icons-material';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function RoomMaster({ onBack }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [page, setPage] = useState(1);
    const [formData, setFormData] = useState({ room_id: null, room_no: '', no_of_occupancy: '' });
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(false);
    const [userId, setUserId] = useState(null);

    useEffect(() => {
        // Get user ID from localStorage (set during login)
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        setUserId(user.id || user.user_id || 1);
        fetchRooms();
    }, []);

    const fetchRooms = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${API_BASE_URL}/room/list`);
            setRooms(res.data || []);
        } catch (err) {
            console.error('Error fetching rooms:', err);
            toast.error('Failed to load rooms');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        if (!formData.room_no || !String(formData.no_of_occupancy).trim()) {
            toast.warning('Please fill all fields');
            return;
        }

        setLoading(true);
        try {
            if (formData.room_id) {
                await axios.post(`${API_BASE_URL}/room/update/${formData.room_id}`, {
                    room_no: formData.room_no,
                    no_of_occupancy: parseInt(formData.no_of_occupancy),
                    updated_id: userId,
                });
                toast.success('Room updated successfully');
            } else {
                await axios.post(`${API_BASE_URL}/room/addRoom`, {
                    room_no: formData.room_no,
                    no_of_occupancy: parseInt(formData.no_of_occupancy),
                    created_id: userId,
                });
                toast.success('Room added successfully');
            }
            handleCancel();
            fetchRooms();
        } catch (err) {
            console.error('Error saving room:', err);
            toast.error(err.response?.data?.message || 'Failed to save room');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = async (room) => {
        try {
            const id = room.room_id || room.id;
            const res = await axios.get(`${API_BASE_URL}/room/${id}`);
            const data = res.data;
            setFormData({
                room_id: data.room_id || data.id,
                room_no: data.room_no || data.roomNo || '',
                no_of_occupancy: data.no_of_occupancy || data.occupancy || data.occupancy_count || '',
            });
        } catch (err) {
            console.error('Error loading room details:', err);
            toast.error('Failed to load room details');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this room?')) return;
        setLoading(true);
        try {
            await axios.delete(`${API_BASE_URL}/room/delete/${id}`);
            toast.success('Room deleted successfully');
            fetchRooms();
        } catch (err) {
            console.error('Error deleting room:', err);
            toast.error(err.response?.data?.message || 'Failed to delete room');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setFormData({ room_id: null, room_no: '', no_of_occupancy: '' });
    };

    // Filter and paginate
    const filteredRooms = rooms.filter((r) => {
        const roomNo = (r.room_no || r.roomNo || '').toString().toLowerCase();
        const occ = String(r.no_of_occupancy || r.occupancy || r.occupancy_count || '');
        return roomNo.includes(searchQuery.toLowerCase()) || occ.includes(searchQuery);
    });

    const paginatedRooms = filteredRooms.slice((page - 1) * entriesPerPage, page * entriesPerPage);

    return (
        <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
            {/* Toast container for react-toastify notifications */}
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
            
            <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 2 }}>
                <Link component="button" variant="body1" onClick={onBack} sx={{ color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                    Home
                </Link>
                <Link component="button" variant="body1" onClick={onBack} sx={{ color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                    Master
                </Link>
                <Typography color="text.primary">Room</Typography>
            </Breadcrumbs>

            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                Room
            </Typography>

            <Card sx={{ mb: 3, boxShadow: 1, overflow: 'visible' }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
                    <Grid container spacing={4}>
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 120 }, fontWeight: 500 }}>Room No</Typography>
                                <TextField fullWidth name="room_no" placeholder="Room no" value={formData.room_no} onChange={handleChange} size="small" sx={{ bgcolor: 'white' }} />
                            </Box>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
                                <Typography sx={{ minWidth: { xs: '100%', sm: 120 }, fontWeight: 500 }}>No of Occupancy</Typography>
                                <TextField fullWidth name="no_of_occupancy" placeholder="No of occupancy" value={formData.no_of_occupancy} onChange={handleChange} size="small" type="number" sx={{ bgcolor: 'white' }} />
                            </Box>
                        </Grid>

                        <Grid item xs={12}>
                            <Box sx={{ display: 'flex', gap: 2, mt: { xs: 2, md: 0 } }}>
                                <Button variant="contained" startIcon={loading ? <CircularProgress size={20} /> : <Save />} onClick={handleSave} disabled={loading} sx={{ bgcolor: '#7c4dff', '&:hover': { bgcolor: '#651fff' }, textTransform: 'none', px: 3 }}>{formData.room_id ? 'Update' : 'Save'}</Button>
                                <Button variant="contained" startIcon={<Cancel />} onClick={handleCancel} disabled={loading} sx={{ bgcolor: '#616161', '&:hover': { bgcolor: '#424242' }, textTransform: 'none', px: 3 }}>Cancel</Button>
                            </Box>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>

            <Card sx={{ boxShadow: 1 }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2">Show</Typography>
                            <Select size="small" value={entriesPerPage} onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setPage(1); }} sx={{ minWidth: 70 }} MenuProps={{ disableScrollLock: true }}>
                                <MenuItem value={10}>10</MenuItem>
                                <MenuItem value={25}>25</MenuItem>
                                <MenuItem value={50}>50</MenuItem>
                                <MenuItem value={100}>100</MenuItem>
                            </Select>
                            <Typography variant="body2">entries</Typography>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2">Search:</Typography>
                            <TextField size="small" variant="outlined" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} sx={{ minWidth: 200 }} />
                        </Box>
                    </Box>

                    {loading ? (
                        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}><CircularProgress /></Box>
                    ) : (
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
                                    {paginatedRooms.map((room) => (
                                        <TableRow key={room.room_id || room.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                            <TableCell component="th" scope="row">{room.room_no || room.roomNo}</TableCell>
                                            <TableCell>{room.no_of_occupancy || room.occupancy || room.occupancy_count}</TableCell>
                                            <TableCell align="center">
                                                <IconButton size="small" onClick={() => handleEdit(room)} disabled={loading} sx={{ bgcolor: '#FFA726', color: 'white', '&:hover': { bgcolor: '#FB8C00' }, width: 32, height: 32 }} aria-label={`Edit ${room.room_no || room.roomNo}`}>
                                                    <Edit fontSize="inherit" />
                                                </IconButton>
                                            </TableCell>
                                            <TableCell align="center">
                                                <IconButton size="small" onClick={() => handleDelete(room.room_id || room.id)} disabled={loading} sx={{ bgcolor: '#EF5350', color: 'white', '&:hover': { bgcolor: '#E53935' }, width: 32, height: 32 }} aria-label={`Delete ${room.room_no || room.roomNo}`}>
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
                    )}

                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                        <Typography variant="body2" color="text.secondary">Showing {(page - 1) * entriesPerPage + 1} to {Math.min(page * entriesPerPage, filteredRooms.length)} of {filteredRooms.length} entries</Typography>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}