import React from 'react';
import { Box, Typography, Button } from '@mui/material';

export default function GoshthiReports({ onBack }) {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight={700} color="primary" gutterBottom>
        Goshthi Reports
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Configure analytics and reporting for Goshthi activity. This area can
        host filters, charts, exports, and scheduled reports for administrators.
      </Typography>
      <Button variant="outlined" onClick={onBack}>
        Back to Goshthi Menu
      </Button>
    </Box>
  );
}

