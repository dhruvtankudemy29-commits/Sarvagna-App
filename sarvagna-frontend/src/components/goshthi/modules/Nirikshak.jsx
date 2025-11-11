import React from 'react';
import { Box, Typography, Button } from '@mui/material';

export default function Nirikshak({ onBack }) {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight={700} color="primary" gutterBottom>
        Nirikshak Management
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Maintain and assign Nirikshak responsibilities for each Goshthi. Capture
        contact information, coverage zones, and reporting hierarchies here.
      </Typography>
      <Button variant="outlined" onClick={onBack}>
        Back to Goshthi Menu
      </Button>
    </Box>
  );
}

