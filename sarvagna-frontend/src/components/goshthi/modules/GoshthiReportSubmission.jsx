import React from 'react';
import { Box, Typography, Button } from '@mui/material';

export default function GoshthiReportSubmission({ onBack }) {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight={700} color="primary" gutterBottom>
        Goshthi Report Submission
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Submit post-session updates, attendance summaries, and qualitative
        feedback. Design upload workflows and validation rules for coordinators
        here.
      </Typography>
      <Button variant="outlined" onClick={onBack}>
        Back to Goshthi Menu
      </Button>
    </Box>
  );
}

