
import React from 'react';
import {
  Box,
  Typography,
  IconButton,
  Breadcrumbs,
  Link,
} from '@mui/material';
import { ArrowBack, NavigateNext } from '@mui/icons-material';

export default function NonSevakRegistration({ onBack }) {
  return (
    <Box>
      <Breadcrumbs
        separator={<NavigateNext fontSize="small" />}
        sx={{ mb: 2 }}
      >
        <Link
          component="button"
          variant="body1"
          onClick={onBack}
          sx={{
            color: 'primary.main',
            textDecoration: 'none',
            '&:hover': { textDecoration: 'underline' },
          }}
        >
          Home
        </Link>
        <Link
          component="button"
          variant="body1"
          onClick={onBack}
          sx={{
            color: 'primary.main',
            textDecoration: 'none',
            '&:hover': { textDecoration: 'underline' },
          }}
        >
          Registration
        </Link>
        <Typography color="text.primary">Non Sevak Registration</Typography>
      </Breadcrumbs>

      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={onBack} sx={{ mr: 2 }}>
          <ArrowBack />
        </IconButton>
        <Typography variant="h5" fontWeight={600}>
          Non Sevak Registration - Coming Soon
        </Typography>
      </Box>
    </Box>
  );
}