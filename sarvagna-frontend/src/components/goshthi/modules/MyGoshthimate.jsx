import React from 'react';
import { Box, Typography, Button } from '@mui/material';

export default function MyGoshthimate({ onBack }) {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight={700} color="primary" gutterBottom>
        My Goshthimate
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Personalised information about the user&apos;s Goshthi groups will be shown
        here. Add participant lists, meeting histories, and key contacts in this
        section.
      </Typography>
      <Button variant="outlined" onClick={onBack}>
        Back to Goshthi Menu
      </Button>
    </Box>
  );
}

