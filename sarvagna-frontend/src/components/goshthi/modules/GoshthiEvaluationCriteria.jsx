import React from 'react';
import { Box, Typography, Button } from '@mui/material';

export default function GoshthiEvaluationCriteria({ onBack }) {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight={700} color="primary" gutterBottom>
        Goshthi Evaluation Criteria
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Document and maintain evaluation rubrics for Goshthi sessions. Define
        scoring standards, qualitative benchmarks, and review cycles in this
        area.
      </Typography>
      <Button variant="outlined" onClick={onBack}>
        Back to Goshthi Menu
      </Button>
    </Box>
  );
}

