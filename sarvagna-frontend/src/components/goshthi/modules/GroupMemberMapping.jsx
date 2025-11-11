import React from 'react';
import { Box, Typography, Button } from '@mui/material';

export default function GroupMemberMapping({ onBack }) {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight={700} color="primary" gutterBottom>
        Group-Member Mapping
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Map sevaks to their respective Goshthi groups. This screen can include
        search, bulk assignment, and status tracking utilities.
      </Typography>
      <Button variant="outlined" onClick={onBack}>
        Back to Goshthi Menu
      </Button>
    </Box>
  );
}

