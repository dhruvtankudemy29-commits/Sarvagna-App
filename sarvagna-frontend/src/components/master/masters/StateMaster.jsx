// ============================================
// FILE: src/components/master/masters/StateMaster.jsx
// ============================================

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
} from '@mui/material';
import {
  Edit,
  Delete,
  Save,
  Cancel,
  NavigateNext,
} from '@mui/icons-material';

export default function StateMaster({ onBack }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [formData, setFormData] = useState({
    countryId: '',
    stateName: '',
  });

  // Sample countries for dropdown
  const countries = [
    { id: 1, name: 'India' },
    { id: 2, name: 'United States' },
    { id: 3, name: 'United Kingdom' },
  ];

  // Sample data
  const [states, setStates] = useState([
    { id: 1, stateName: 'Andhra Pradesh', countryName: 'India', countryId: 1 },
    { id: 2, stateName: 'Arunachal Pradesh', countryName: 'India', countryId: 1 },
  ]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    if (!formData.countryId || !formData.stateName) {
      alert('Please fill all fields');
      return;
    }

    const country = countries.find(c => c.id === formData.countryId);
    const newState = {
      id: states.length + 1,
      stateName: formData.stateName,
      countryName: country.name,
      countryId: formData.countryId,
    };

    setStates([...states, newState]);
    handleCancel();
    console.log('Saving:', formData);
  };

  const handleCancel = () => {
    setFormData({
      countryId: '',
      stateName: '',
    });
  };

  const handleEdit = (state) => {
    setFormData({
      countryId: state.countryId,
      stateName: state.stateName,
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this state?')) {
      setStates(states.filter((s) => s.id !== id));
    }
  };

  return (
    <Box>
      {/* Breadcrumbs */}
      <Breadcrumbs
        separator={<NavigateNext fontSize="small" />}
        sx={{ mb: 2 }}
      >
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
        <Typography color="text.primary">State</Typography>
      </Breadcrumbs>

      {/* Page Title */}
      <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
        State
      </Typography>

      {/* Form Card */}
      <Card sx={{ mb: 3, boxShadow: 1 }}>
        <CardContent sx={{ p: 3 }}>
          <Grid container spacing={3}>
            {/* Country Dropdown */}
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography sx={{ minWidth: 150, fontWeight: 500 }}>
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
                    <MenuItem value="" disabled>
                      Select country
                    </MenuItem>
                    {countries.map((country) => (
                      <MenuItem key={country.id} value={country.id}>
                        {country.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
            </Grid>

            {/* State Name */}
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography sx={{ minWidth: 150, fontWeight: 500 }}>
                  State
                </Typography>
                <TextField
                  fullWidth
                  name="stateName"
                  placeholder="State name"
                  value={formData.stateName}
                  onChange={handleChange}
                  size="small"
                />
              </Box>
            </Grid>

            {/* Action Buttons */}
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 2 }}>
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
                  Save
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
        <CardContent sx={{ p: 3 }}>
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
                onChange={(e) => setEntriesPerPage(e.target.value)}
                sx={{ minWidth: 80 }}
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
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{ minWidth: 200 }}
              />
            </Box>
          </Box>

          {/* Data Table */}
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell
                    sx={{
                      fontWeight: 600,
                      bgcolor: '#f5f5f5',
                      borderBottom: '2px solid #e0e0e0',
                    }}
                  >
                    State Name
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: 600,
                      bgcolor: '#f5f5f5',
                      borderBottom: '2px solid #e0e0e0',
                    }}
                  >
                    Country Name
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: 600,
                      bgcolor: '#f5f5f5',
                      borderBottom: '2px solid #e0e0e0',
                      textAlign: 'center',
                    }}
                  >
                    Edit
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: 600,
                      bgcolor: '#f5f5f5',
                      borderBottom: '2px solid #e0e0e0',
                      textAlign: 'center',
                    }}
                  >
                    Delete
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {states
                  .filter((state) =>
                    state.stateName
                      .toLowerCase()
                      .includes(searchQuery.toLowerCase()) ||
                    state.countryName
                      .toLowerCase()
                      .includes(searchQuery.toLowerCase())
                  )
                  .map((state) => (
                    <TableRow key={state.id} hover>
                      <TableCell>{state.stateName}</TableCell>
                      <TableCell>{state.countryName}</TableCell>
                      <TableCell align="center">
                        <IconButton
                          size="small"
                          onClick={() => handleEdit(state)}
                          sx={{
                            bgcolor: '#FFA726',
                            color: 'white',
                            '&:hover': { bgcolor: '#FB8C00' },
                            width: 32,
                            height: 32,
                          }}
                        >
                          <Edit fontSize="small" />
                        </IconButton>
                      </TableCell>
                      <TableCell align="center">
                        <IconButton
                          size="small"
                          onClick={() => handleDelete(state.id)}
                          sx={{
                            bgcolor: '#EF5350',
                            color: 'white',
                            '&:hover': { bgcolor: '#E53935' },
                            width: 32,
                            height: 32,
                          }}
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
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Showing 1 to {states.length} of {states.length} entries
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}