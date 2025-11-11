import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Stack,
  Card,
  CardContent,
  Grid,
  TextField,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Paper,
  InputAdornment,
  Select,
  FormControl,
  OutlinedInput,
  InputLabel,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SearchIcon from '@mui/icons-material/Search';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

const groupOptions = [
  'Select Group',
  'C03-Mahelav',
  'X17-AST (Canada)',
  'G01-Delhi',
  'E14-Olpod',
];

const pageSizeOptions = [10, 25, 50];

const columns = [
  'Group Name',
  'Sevak Name',
  'Month-Year',
  'Schedule Date',
  'From Time',
  'To Time',
  'Score',
  'Status',
];

export default function NewGoshthiAdmin({ onBack }) {
  const [formValues, setFormValues] = useState({
    group: 'Select Group',
    nextDate: '',
    fromTime: '',
    toTime: '',
    location: '',
  });
  const [pageSize, setPageSize] = useState(pageSizeOptions[0]);
  const [searchText, setSearchText] = useState('');

  const handleFormChange = (field) => (event) => {
    setFormValues((prev) => ({ ...prev, [field]: event.target.value }));
  };

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={2} sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700} color="primary" gutterBottom>
            New Goshthi (Admin)
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Create upcoming Goshthi records manually whenever automation is not available.
          </Typography>
        </Box>
        <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={onBack}>
          Back to Goshthi Menu
        </Button>
      </Stack>

      <Card elevation={0} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', mb: 4 }}>
        <CardContent>
          <Typography variant="body2" color="error.main" fontWeight={600} textAlign="center" sx={{ mb: 3 }}>
            This form is for admin use. Admin can create next goshthi for any group, if for some reason it is not created.
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel id="goshthi-group-label">Group</InputLabel>
                <Select
                  labelId="goshthi-group-label"
                  value={formValues.group}
                  label="Group"
                  onChange={handleFormChange('group')}
                  displayEmpty
                >
                  {groupOptions.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                label="Next Goshthi Date"
                type="date"
                fullWidth
                value={formValues.nextDate}
                onChange={handleFormChange('nextDate')}
                InputLabelProps={{ shrink: true }}
                placeholder="dd-mm-yyyy"
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                label="From Time"
                type="time"
                fullWidth
                value={formValues.fromTime}
                onChange={handleFormChange('fromTime')}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                label="To Time"
                type="time"
                fullWidth
                value={formValues.toTime}
                onChange={handleFormChange('toTime')}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                label="Location"
                fullWidth
                value={formValues.location}
                onChange={handleFormChange('location')}
                placeholder="Enter venue or meeting link"
              />
            </Grid>
            <Grid item xs={12} md={6} display="flex" alignItems="center">
              <Button
                variant="contained"
                startIcon={<AddCircleOutlineIcon />}
                size="large"
                sx={{ px: 4, py: 1.5, borderRadius: 2 }}
              >
                Create new goshthi
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Card elevation={0} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <Grid item xs={12} md={4} lg={3}>
              <FormControl size="small" fullWidth>
                <InputLabel id="page-size-label">Show</InputLabel>
                <Select
                  labelId="page-size-label"
                  value={pageSize}
                  label="Show"
                  onChange={(event) => setPageSize(event.target.value)}
                  input={<OutlinedInput label="Show" />}
                >
                  {pageSizeOptions.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option} entries
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={8} lg={4} sx={{ ml: { lg: 'auto' } }}>
              <TextField
                size="small"
                fullWidth
                placeholder="Search"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
          </Grid>

          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  {columns.map((column) => (
                    <TableCell key={column} sx={{ fontWeight: 600 }}>
                      {column}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell colSpan={columns.length} align="center" sx={{ py: 6, color: 'text.secondary' }}>
                    No data available in table
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={2} sx={{ mt: 3 }}>
            <Typography variant="body2" color="text.secondary">
              Showing 0 to 0 of 0 entries
            </Typography>
            <Stack direction="row" spacing={1}>
              <Button variant="outlined" size="small">
                Previous
              </Button>
              <Button variant="outlined" size="small">
                Next
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}

