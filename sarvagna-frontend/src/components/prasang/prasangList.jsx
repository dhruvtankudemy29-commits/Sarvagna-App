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
    InputLabel,
    Grid,
    Breadcrumbs,
    Link,
    Pagination,
    CircularProgress,
    Alert,
    Radio,
    RadioGroup,
    FormControlLabel,
    Chip,
    Tooltip
} from '@mui/material';
import {
    Add as AddIcon,
    Edit as EditIcon,
    Delete as DeleteIcon,
    Print as PrintIcon,
    Visibility as ViewIcon,
    Search as SearchIcon,
    Home as HomeIcon
} from '@mui/icons-material';
import axios from 'axios';
import jsPDF from 'jspdf';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const PrasangList = ({ onAdd }) => {
    // State Management
    const [prasangs, setPrasangs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Filter States
    const [filterType, setFilterType] = useState('all'); // 'all' or 'filter'
    const [filters, setFilters] = useState({
        talim_batch_id: '',
        sevak_id: '',
        status: '',
        grade_id: '',
        from_date: '',
        to_date: '',
        search: ''
    });

    // Dropdown Options
    const [talimBatches, setTalimBatches] = useState([]);
    const [sevaks, setSevaks] = useState([]);
    const [grades, setGrades] = useState([]);

    // Pagination
    const [page, setPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [totalCount, setTotalCount] = useState(0);

    // Status Options
    const statusOptions = [
        { value: 'New', label: 'New', color: 'warning' },
        { value: 'Approved', label: 'Approved', color: 'success' },
        { value: 'Rejected', label: 'Rejected', color: 'error' }
    ];

    // Fetch initial data
    useEffect(() => {
        fetchTalimBatches();
        fetchSevaks();
        fetchGrades();
        fetchPrasangs();
    }, []);

    // Fetch data when filters change
    useEffect(() => {
        fetchPrasangs();
    }, [page, rowsPerPage]);

    // Fetch Talim Batches
    const fetchTalimBatches = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/talim-batch/list`);
            setTalimBatches(response.data);
        } catch (err) {
            console.error('Error fetching talim batches:', err);
        }
    };

    // Fetch Sevaks
    const fetchSevaks = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/sevak/list`);
            setSevaks(response.data);
        } catch (err) {
            console.error('Error fetching sevaks:', err);
        }
    };

    // Fetch Grades
    const fetchGrades = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/grade/list`);
            setGrades(response.data);
        } catch (err) {
            console.error('Error fetching grades:', err);
        }
    };

    // Fetch Prasangs
    const fetchPrasangs = async () => {
        try {
            setLoading(true);
            setError('');

            const params = {
                page,
                limit: rowsPerPage,
                ...(filterType === 'filter' && filters)
            };

            const response = await axios.get(`${API_BASE_URL}/prasang/list`, { params });
            setPrasangs(response.data.data || []);
            setTotalCount(response.data.total || 0);
        } catch (err) {
            console.error('Error fetching prasangs:', err);
            setError('Failed to fetch prasangs');
        } finally {
            setLoading(false);
        }
    };

    // Handle Filter Change
    const handleFilterChange = (field, value) => {
        setFilters(prev => ({ ...prev, [field]: value }));
    };

    // Handle Search
    const handleSearch = () => {
        setPage(1);
        fetchPrasangs();
    };

    // Handle Delete
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this prasang?')) return;

        try {
            setLoading(true);
            await axios.delete(`${API_BASE_URL}/prasang/delete/${id}`);
            setSuccess('Prasang deleted successfully');
            fetchPrasangs();
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            console.error('Error deleting prasang:', err);
            setError('Failed to delete prasang');
            setTimeout(() => setError(''), 3000);
        } finally {
            setLoading(false);
        }
    };

    // Format Date
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB');
    };

    // Function to generate and download PDF
    const handlePrintPrasang = async (prasangId) => {
        try {
            setLoading(true);
            // Fetch detailed prasang data
            const response = await axios.get(`${API_BASE_URL}/prasang/${prasangId}`);
            const prasang = response.data;

            // Create new PDF document
            const doc = new jsPDF();
            const pageWidth = doc.internal.pageSize.getWidth();

            // Add header
            doc.setFontSize(20);
            doc.text('Prasang Details', pageWidth/2, 20, { align: 'center' });

            // Add content
            doc.setFontSize(12);
            let y = 40;
            const leftMargin = 20;
            const lineHeight = 8;

            // Helper function to add a line of text
            const addLine = (label, value) => {
                doc.text(`${label}: ${value || '-'}`, leftMargin, y);
                y += lineHeight;
            };

            // Add prasang details
            addLine('Date', formatDate(prasang.prasang_date));
            addLine('YTK ID', prasang.ytk_id);
            addLine('Sevak Name', prasang.sevak_name);
            addLine('Title', prasang.prasang_title);
            addLine('Status', prasang.status);
            
            // Add Vishay with word wrap
            y += lineHeight;
            doc.text('Vishay:', leftMargin, y);
            y += lineHeight;
            const vishayLines = doc.splitTextToSize(prasang.vishay || '-', pageWidth - 40);
            doc.text(vishayLines, leftMargin, y);
            y += (vishayLines.length * lineHeight);

            // Add Description with word wrap
            y += lineHeight;
            doc.text('Description:', leftMargin, y);
            y += lineHeight;
            const descriptionLines = doc.splitTextToSize(prasang.description || '-', pageWidth - 40);
            doc.text(descriptionLines, leftMargin, y);

            // Save the PDF
            doc.save(`prasang_${prasangId}_${formatDate(prasang.prasang_date)}.pdf`);
            
        } catch (err) {
            console.error('Error generating PDF:', err);
            setError('Failed to generate PDF');
        } finally {
            setLoading(false);
        }
    };

    // Get Status Chip
    const getStatusChip = (status) => {
        const statusObj = statusOptions.find(s => s.value === status);
        return (
            <Chip
                label={statusObj?.label || status}
                color={statusObj?.color || 'default'}
                size="small"
            />
        );
    };

    return (
        <Box sx={{ p: 3 }}>
            {/* Breadcrumbs */}
            <Breadcrumbs sx={{ mb: 3 }}>
                <Link
                    underline="hover"
                    sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
                    color="inherit"
                >
                    <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
                    Home
                </Link>
                <Typography color="text.primary">Prasang</Typography>
            </Breadcrumbs>

            {/* Alerts */}
            {error && (
                <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
                    {error}
                </Alert>
            )}
            {success && (
                <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess('')}>
                    {success}
                </Alert>
            )}

            {/* Header */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5">Prasang List</Typography>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    color="primary"
                    onClick={() => {
                        if (typeof onAdd === 'function') onAdd();
                        else window.location.href = '/prasang/add';
                    }}
                >
                    Add Prasang
                </Button>
            </Box>

            {/* Filter Card */}
            <Card sx={{ mb: 3 }}>
                <CardContent>
                    {/* Filter Type Radio */}
                    <RadioGroup
                        row
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                        sx={{ mb: 2 }}
                    >
                        <FormControlLabel value="all" control={<Radio />} label="View All Prasang" />
                        <FormControlLabel value="filter" control={<Radio />} label="Filter By" />
                    </RadioGroup>

                    {/* Filters */}
                    {filterType === 'filter' && (
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={3}>
                                <FormControl fullWidth size="small">
                                    <InputLabel>Talim Batch</InputLabel>
                                    <Select
                                        value={filters.talim_batch_id}
                                        onChange={(e) => handleFilterChange('talim_batch_id', e.target.value)}
                                        label="Talim Batch"
                                    >
                                        <MenuItem value="">All</MenuItem>
                                        {talimBatches.map((batch) => (
                                            <MenuItem key={batch.talim_batch_id} value={batch.talim_batch_id}>
                                                {batch.talim_year}-{batch.talim_batch}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>

                            <Grid item xs={12} sm={6} md={3}>
                                <FormControl fullWidth size="small">
                                    <InputLabel>Sevak Name</InputLabel>
                                    <Select
                                        value={filters.sevak_id}
                                        onChange={(e) => handleFilterChange('sevak_id', e.target.value)}
                                        label="Sevak Name"
                                    >
                                        <MenuItem value="">All</MenuItem>
                                        {sevaks.map((sevak) => (
                                            <MenuItem key={sevak.sevak_id} value={sevak.sevak_id}>
                                                {sevak.ytk_id} - {sevak.first_name} {sevak.last_name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>

                            <Grid item xs={12} sm={6} md={3}>
                                <TextField
                                    fullWidth
                                    size="small"
                                    type="date"
                                    label="Prasang From Date"
                                    InputLabelProps={{ shrink: true }}
                                    value={filters.from_date}
                                    onChange={(e) => handleFilterChange('from_date', e.target.value)}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6} md={3}>
                                <TextField
                                    fullWidth
                                    size="small"
                                    type="date"
                                    label="Prasang To Date"
                                    InputLabelProps={{ shrink: true }}
                                    value={filters.to_date}
                                    onChange={(e) => handleFilterChange('to_date', e.target.value)}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6} md={3}>
                                <FormControl fullWidth size="small">
                                    <InputLabel>Status</InputLabel>
                                    <Select
                                        value={filters.status}
                                        onChange={(e) => handleFilterChange('status', e.target.value)}
                                        label="Status"
                                    >
                                        <MenuItem value="">All</MenuItem>
                                        {statusOptions.map((status) => (
                                            <MenuItem key={status.value} value={status.value}>
                                                {status.label}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>

                            <Grid item xs={12} sm={6} md={3}>
                                <FormControl fullWidth size="small">
                                    <InputLabel>Grade</InputLabel>
                                    <Select
                                        value={filters.grade_id}
                                        onChange={(e) => handleFilterChange('grade_id', e.target.value)}
                                        label="Grade"
                                    >
                                        <MenuItem value="">All</MenuItem>
                                        {grades.map((grade) => (
                                            <MenuItem key={grade.grade_id} value={grade.grade_id}>
                                                {grade.grade_name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>

                            <Grid item xs={12} sm={6} md={3}>
                                <Button
                                    fullWidth
                                    variant="contained"
                                    startIcon={<SearchIcon />}
                                    onClick={handleSearch}
                                    sx={{ height: '40px' }}
                                >
                                    Search
                                </Button>
                            </Grid>
                        </Grid>
                    )}
                </CardContent>
            </Card>

            {/* Table */}
            <Card>
                <CardContent>
                    {/* Rows per page */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ mr: 1 }}>Show</Typography>
                            <Select
                                size="small"
                                value={rowsPerPage}
                                onChange={(e) => {
                                    setRowsPerPage(e.target.value);
                                    setPage(1);
                                }}
                            >
                                <MenuItem value={10}>10</MenuItem>
                                <MenuItem value={25}>25</MenuItem>
                                <MenuItem value={50}>50</MenuItem>
                                <MenuItem value={100}>100</MenuItem>
                            </Select>
                            <Typography sx={{ ml: 1 }}>entries</Typography>
                        </Box>

                        <TextField
                            size="small"
                            placeholder="Search..."
                            value={filters.search}
                            onChange={(e) => handleFilterChange('search', e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        />
                    </Box>

                    {/* Loading */}
                    {loading && (
                        <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
                            <CircularProgress />
                        </Box>
                    )}

                    {/* Table */}
                    {!loading && (
                        <TableContainer>
                            <Table>
                                <TableHead>
                                    <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                        <TableCell>Date</TableCell>
                                        <TableCell>YTK ID</TableCell>
                                        <TableCell>Sevak Name</TableCell>
                                        <TableCell>Title</TableCell>
                                        <TableCell>Vishay</TableCell>
                                        <TableCell>Grade</TableCell>
                                        <TableCell>Status</TableCell>
                                        <TableCell align="center">View</TableCell>
                                        <TableCell align="center">Edit</TableCell>
                                        <TableCell align="center">Delete</TableCell>
                                        <TableCell align="center">Print</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {prasangs.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={11} align="center">
                                                No prasangs found
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        prasangs.map((prasang) => (
                                            <TableRow key={prasang.prasang_id} hover>
                                                <TableCell>{formatDate(prasang.prasang_date)}</TableCell>
                                                <TableCell>{prasang.ytk_id}</TableCell>
                                                <TableCell>{prasang.sevak_name}</TableCell>
                                                <TableCell>{prasang.prasang_title}</TableCell>
                                                <TableCell>
                                                    <Tooltip title={prasang.vishay || ''}>
                                                        <Typography noWrap sx={{ maxWidth: 200 }}>
                                                            {prasang.vishay}
                                                        </Typography>
                                                    </Tooltip>
                                                </TableCell>
                                                <TableCell>{prasang.grade_name || '-'}</TableCell>
                                                <TableCell>{getStatusChip(prasang.status)}</TableCell>
                                                <TableCell align="center">
                                                    <IconButton
                                                        color="info"
                                                        size="small"
                                                        href={`/prasang/view/${prasang.prasang_id}`}
                                                    >
                                                        <ViewIcon />
                                                    </IconButton>
                                                </TableCell>
                                                <TableCell align="center">
                                                    <IconButton
                                                        color="warning"
                                                        size="small"
                                                        href={`/prasang/edit/${prasang.prasang_id}`}
                                                    >
                                                        <EditIcon />
                                                    </IconButton>
                                                </TableCell>
                                                <TableCell align="center">
                                                    <IconButton
                                                        color="error"
                                                        size="small"
                                                        onClick={() => handleDelete(prasang.prasang_id)}
                                                    >
                                                        <DeleteIcon />
                                                    </IconButton>
                                                </TableCell>
                                                <TableCell align="center">
                                                    <IconButton
                                                        color="success"
                                                        size="small"
                                                        onClick={() => handlePrintPrasang(prasang.prasang_id)}
                                                        disabled={loading}
                                                    >
                                                        <PrintIcon />
                                                    </IconButton>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    )}

                    {/* Pagination */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2, alignItems: 'center' }}>
                        <Typography variant="body2">
                            Showing {((page - 1) * rowsPerPage) + 1} to {Math.min(page * rowsPerPage, totalCount)} of {totalCount} entries
                        </Typography>
                        <Pagination
                            count={Math.ceil(totalCount / rowsPerPage)}
                            page={page}
                            onChange={(e, value) => setPage(value)}
                            color="primary"
                        />
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};

export default PrasangList;