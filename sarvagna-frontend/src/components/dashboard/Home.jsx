import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Select,
  MenuItem,
  FormControl,
} from '@mui/material';
import {
  Search,
  Notifications,
  AccessTime,
  Event,
} from '@mui/icons-material';

// Sample data for the table
const upcomingDates = [
  { id: 1, srNo: 1, sevakName: 'YTK2007S079 - Amit Bipinbhai Patel', birthDate: '01-Nov', marriageDate: '' },
  { id: 2, srNo: 2, sevakName: 'YTK2011S107 - Hardik Kirtikumar Sharma', birthDate: '01-Nov', marriageDate: '10-Dec' },
];

export default function DashboardHome() {
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <Box>
      {/* Page Title */}
      <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
        Profile Request
      </Typography>

      {/* Stats Cards */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 3 }}>
        {/* Pending Profile Request Card */}
        <Card sx={{ boxShadow: 2, borderRadius: 2 }}>
          <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box
              sx={{
                width: 60,
                height: 60,
                borderRadius: 2,
                bgcolor: '#FDB022',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
              }}
            >
              <AccessTime sx={{ fontSize: 32 }} />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Pending Profile Request
              </Typography>
              <Typography variant="h4" fontWeight={700}>
                3
              </Typography>
            </Box>
            <Button
              variant="contained"
              size="small"
              sx={{
                bgcolor: '#FDB022',
                '&:hover': { bgcolor: '#e69d1a' },
                textTransform: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              View Requests
            </Button>
          </CardContent>
        </Card>

        {/* Pending Goshthi Date Change Card */}
        <Card sx={{ boxShadow: 2, borderRadius: 2 }}>
          <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box
              sx={{
                width: 60,
                height: 60,
                borderRadius: 2,
                bgcolor: '#FDB022',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
              }}
            >
              <Event sx={{ fontSize: 32 }} />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Pending Goshthi Date Change Requests
              </Typography>
              <Typography variant="h4" fontWeight={700}>
                0
              </Typography>
            </Box>
            <Button
              variant="contained"
              size="small"
              sx={{
                bgcolor: '#FDB022',
                '&:hover': { bgcolor: '#e69d1a' },
                textTransform: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              View Requests
            </Button>
          </CardContent>
        </Card>
      </Box>

      {/* Upcoming Birth Date / Marriage Date Section */}
      <Card sx={{ boxShadow: 2, borderRadius: 2 }}>
        <Box
          sx={{
            bgcolor: '#dc3545',
            color: 'white',
            px: 3,
            py: 1.5,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <Notifications />
          <Typography variant="h6" fontWeight={600}>
            Upcoming Birth Date / Marriage Date
          </Typography>
        </Box>

        <CardContent>
          {/* Table Controls */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, flexWrap: 'wrap', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="body2">Show</Typography>
              <FormControl size="small">
                <Select
                  value={entriesPerPage}
                  onChange={(e) => setEntriesPerPage(e.target.value)}
                  sx={{ minWidth: 80 }}
                >
                  <MenuItem value={10}>10</MenuItem>
                  <MenuItem value={25}>25</MenuItem>
                  <MenuItem value={50}>50</MenuItem>
                  <MenuItem value={100}>100</MenuItem>
                </Select>
              </FormControl>
              <Typography variant="body2">entries</Typography>
            </Box>

            <TextField
              size="small"
              placeholder="Search:"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search fontSize="small" />
                  </InputAdornment>
                ),
              }}
              sx={{ minWidth: 250 }}
            />
          </Box>

          {/* Data Table */}
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa' }}>Sr No</TableCell>
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa' }}>Sevak Name</TableCell>
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa' }}>Birth Date</TableCell>
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8f9fa' }}>Marriage Date</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {upcomingDates.map((row) => (
                  <TableRow key={row.id} hover>
                    <TableCell>{row.srNo}</TableCell>
                    <TableCell>{row.sevakName}</TableCell>
                    <TableCell>{row.birthDate}</TableCell>
                    <TableCell>{row.marriageDate}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Table Footer */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2, alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Showing 1 to {upcomingDates.length} of {upcomingDates.length} entries
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button variant="outlined" size="small" disabled>
                Previous
              </Button>
              <Button variant="contained" size="small">
                1
              </Button>
              <Button variant="outlined" size="small">
                Next
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
