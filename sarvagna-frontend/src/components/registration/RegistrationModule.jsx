import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
} from '@mui/material';
import {
  PersonAdd,
  PersonOff,
  ListAlt,
  Assessment,
} from '@mui/icons-material';

// Import individual registration components
import SevakRegistration from './modules/SevakRegistration';
import NonSevakRegistration from './modules/NonSevakRegistration';
import SevakList from './modules/SevakList';
import ReportModule from './modules/ReportModule';

const registrationItems = [
  {
    id: 'sevak-registration',
    title: 'Sevak Registration',
    icon: PersonAdd,
    color: '#4CAF50',
    component: SevakRegistration,
    description: 'Register new Sevak members',
  },
  {
    id: 'non-sevak-registration',
    title: 'Non Sevak Registration',
    icon: PersonOff,
    color: '#FF9800',
    component: NonSevakRegistration,
    description: 'Register non-Sevak members',
  },
  {
    id: 'sevak-list',
    title: 'Sevak List',
    icon: ListAlt,
    color: '#2196F3',
    component: SevakList,
    description: 'View all registered Sevaks',
  },
  {
    id: 'report',
    title: 'Report',
    icon: Assessment,
    color: '#9C27B0',
    component: ReportModule,
    description: 'Generate registration reports',
  },
];

export default function RegistrationModule() {
  const [selectedModule, setSelectedModule] = useState(null);

  const handleCardClick = (item) => {
    setSelectedModule(item);
  };

  const handleBack = () => {
    setSelectedModule(null);
  };

  // If a module is selected, show its component
  if (selectedModule) {
    const SelectedComponent = selectedModule.component;
    return <SelectedComponent onBack={handleBack} />;
  }

  // Otherwise, show the card grid
  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} color="primary" gutterBottom>
          Registration Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage Sevak and Non-Sevak registrations
        </Typography>
      </Box>

      {/* Registration Cards Grid - 4 cards in a row */}
      <Grid container spacing={3}>
        {registrationItems.map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item.id}>
            <Card
              onClick={() => handleCardClick(item)}
              sx={{
                cursor: 'pointer',
                height: '100%',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: 6,
                },
                borderTop: `4px solid ${item.color}`,
              }}
            >
              <CardContent
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  py: 4,
                  minHeight: 200,
                }}
              >
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: '16px',
                    bgcolor: `${item.color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 2,
                  }}
                >
                  <item.icon sx={{ fontSize: 40, color: item.color }} />
                </Box>
                <Typography
                  variant="h6"
                  fontWeight={600}
                  color="text.primary"
                  gutterBottom
                >
                  {item.title}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1 }}
                >
                  {item.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}