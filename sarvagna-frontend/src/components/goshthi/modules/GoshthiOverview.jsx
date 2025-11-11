import React from 'react';
import {
  Box,
  Typography,
  Stack,
  Card,
  CardContent,
  CardHeader,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  Checkbox,
  IconButton,
} from '@mui/material';
import FlashOnIcon from '@mui/icons-material/FlashOn';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const requestRows = [
  {
    id: 1,
    highlight: true,
    validReason: true,
    groupName: 'C03-Mahelav',
    scheduledDate: '14/08/2022',
    requestedDate: '23/11/2025',
    fromTime: '09:00 AM',
    toTime: '11:00 AM',
    location: 'Sojitra',
    reason: '',
    status: 'pending',
  },
  {
    id: 2,
    highlight: true,
    validReason: true,
    groupName: 'X17-AST (Canada)',
    scheduledDate: '26/10/2025',
    requestedDate: '15/11/2025',
    fromTime: '11:00 AM',
    toTime: '12:30 PM',
    location: 'Halifax',
    reason: '',
    status: 'pending',
  },
  {
    id: 3,
    highlight: true,
    validReason: true,
    groupName: 'G01-Delhi',
    scheduledDate: '12/06/2022',
    requestedDate: '12/06/2022',
    fromTime: '10:00 AM',
    toTime: '10:00 AM',
    location: 'BAPS',
    reason: '',
    status: 'pending',
  },
  {
    id: 4,
    highlight: false,
    validReason: false,
    groupName: 'E14-Olpod',
    scheduledDate: '05/07/2021',
    requestedDate: '13/10/2025',
    fromTime: '08:30 PM',
    toTime: '10:30 PM',
    location: 'Kudiyana mandire',
    reason: '',
    status: 'accepted',
  },
  {
    id: 5,
    highlight: false,
    validReason: false,
    groupName: 'Z02-Kampala-Uganda-Africa',
    scheduledDate: '18/06/2022',
    requestedDate: '30/10/2025',
    fromTime: '08:00 AM',
    toTime: '10:00 AM',
    location: 'MEETBHAI HOME',
    reason: '',
    status: 'accepted',
  },
  {
    id: 6,
    highlight: false,
    validReason: false,
    groupName: 'B18-Bareja',
    scheduledDate: '13/06/2022',
    requestedDate: '21/09/2025',
    fromTime: '09:00 AM',
    toTime: '10:15 AM',
    location: 'Snehmilan Sarangpur',
    reason: '',
    status: 'accepted',
  },
];

export default function GoshthiOverview({ onBack }) {
  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems="flex-start" sx={{ mb: 3 }} gap={2}>
        <Box>
          <Typography variant="h4" fontWeight={700} color="primary" gutterBottom>
            New Goshthi Date Requested
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Review recent date change requests and approve or reject them from this list.
          </Typography>
        </Box>
        <Button
          variant="outlined"
          startIcon={<ArrowBackIcon />}
          onClick={onBack}
          sx={{ alignSelf: { xs: 'stretch', sm: 'center' } }}
        >
          Back to Goshthi Menu
        </Button>
      </Stack>

      <Card elevation={0} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
        <CardHeader
          title={
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <FlashOnIcon color="warning" />
              <Typography variant="h6" fontWeight={600} color="text.primary">
                Pending & Processed Requests
              </Typography>
            </Stack>
          }
          subheader="Use quick actions to respond to each group."
          sx={{
            pb: 0,
            '& .MuiCardHeader-subheader': {
              color: 'text.secondary',
              fontSize: 14,
            },
          }}
        />
        <CardContent sx={{ pt: 0 }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ width: 68 }} align="center">
                    <FlashOnIcon fontSize="small" sx={{ color: 'warning.main' }} />
                  </TableCell>
                  <TableCell>Valid Reason</TableCell>
                  <TableCell>Group Name</TableCell>
                  <TableCell>Scheduled Date</TableCell>
                  <TableCell>Requested Date</TableCell>
                  <TableCell>From Time</TableCell>
                  <TableCell>To Time</TableCell>
                  <TableCell>Location</TableCell>
                  <TableCell>Reason for new date</TableCell>
                  <TableCell align="center">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {requestRows.map((row) => (
                  <TableRow
                    key={row.id}
                    sx={{
                      '&:nth-of-type(odd)': { bgcolor: 'action.hover' },
                      '&:hover': { bgcolor: 'action.selected' },
                    }}
                  >
                    <TableCell align="center">
                      <Stack direction="row" justifyContent="center" alignItems="center" spacing={1}>
                        <Checkbox size="small" color="warning" />
                        {row.highlight && (
                          <IconButton size="small" sx={{ color: 'warning.main' }}>
                            <FlashOnIcon fontSize="inherit" />
                          </IconButton>
                        )}
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={row.validReason ? 'Yes' : 'No'}
                        size="small"
                        color={row.validReason ? 'success' : 'default'}
                        variant={row.validReason ? 'filled' : 'outlined'}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2" fontWeight={600}>
                        {row.groupName}
                      </Typography>
                    </TableCell>
                    <TableCell>{row.scheduledDate}</TableCell>
                    <TableCell>{row.requestedDate}</TableCell>
                    <TableCell>{row.fromTime}</TableCell>
                    <TableCell>{row.toTime}</TableCell>
                    <TableCell>{row.location}</TableCell>
                    <TableCell>{row.reason || '-'}</TableCell>
                    <TableCell align="center">
                      {row.status === 'pending' ? (
                        <Stack direction="row" spacing={1} justifyContent="center">
                          <Button
                            size="small"
                            variant="contained"
                            color="success"
                            startIcon={<CheckCircleOutlineIcon fontSize="small" />}
                          >
                            Accept
                          </Button>
                          <Button
                            size="small"
                            variant="contained"
                            color="error"
                            startIcon={<CancelOutlinedIcon fontSize="small" />}
                          >
                            Reject
                          </Button>
                        </Stack>
                      ) : (
                        <Chip
                          label="Accepted"
                          size="small"
                          color="success"
                          icon={<CheckCircleOutlineIcon fontSize="small" />}
                          sx={{ fontWeight: 600 }}
                        />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
}

