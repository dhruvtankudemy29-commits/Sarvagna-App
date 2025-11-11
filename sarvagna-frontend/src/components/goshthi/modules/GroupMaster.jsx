import React from 'react';
import { Box, Typography, Button } from '@mui/material';

export default function GroupMaster({ onBack }) {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight={700} color="primary" gutterBottom>
        Group Master
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Use this section to manage Goshthi groups, assign leaders, and maintain
        metadata. Add forms and grids here to capture detailed configurations.
      </Typography>
      <Button variant="outlined" onClick={onBack}>
        Back to Goshthi Menu
      </Button>
    </Box>
  );
}

