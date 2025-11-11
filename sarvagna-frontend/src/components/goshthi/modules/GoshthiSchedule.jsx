import React from 'react';
import { Box, Typography, Button } from '@mui/material';

export default function GoshthiSchedule({ onBack }) {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight={700} color="primary" gutterBottom>
        Goshthi Schedule
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Plan and track upcoming Goshthi sessions. Integrate calendars, reminders,
        and attendance tracking tools in this workspace.
      </Typography>
      <Button variant="outlined" onClick={onBack}>
        Back to Goshthi Menu
      </Button>
    </Box>
  );
}

