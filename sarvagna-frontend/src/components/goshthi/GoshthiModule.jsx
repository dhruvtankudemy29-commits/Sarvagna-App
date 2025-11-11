import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
} from '@mui/material';
import {
  Groups,
  AddCircle,
  Diversity3,
  Assessment,
  AccountTree,
  AdminPanelSettings,
  Hub,
  EventAvailable,
  CloudUpload,
  ChecklistRtl,
} from '@mui/icons-material';

import GoshthiOverview from './modules/GoshthiOverview';
import NewGoshthiAdmin from './modules/NewGoshthiAdmin';
import MyGoshthimate from './modules/MyGoshthimate';
import GoshthiReports from './modules/GoshthiReports';
import GroupMaster from './modules/GroupMaster';
import Nirikshak from './modules/Nirikshak';
import GroupMemberMapping from './modules/GroupMemberMapping';
import GoshthiSchedule from './modules/GoshthiSchedule';
import GoshthiReportSubmission from './modules/GoshthiReportSubmission';
import GoshthiEvaluationCriteria from './modules/GoshthiEvaluationCriteria';

const goshthiItems = [
  {
    id: 'overview',
    title: 'Goshthi',
    description: 'Central hub for all Goshthi activities and quick actions.',
    icon: Groups,
    color: '#4caf50',
    chipLabel: 'Dashboard',
    component: GoshthiOverview,
  },
  {
    id: 'new-admin',
    title: 'New Goshthi (for Admin)',
    description: 'Create new Goshthi groups with guided workflows.',
    icon: AddCircle,
    color: '#2196f3',
    chipLabel: 'Admin',
    component: NewGoshthiAdmin,
  },
  {
    id: 'goshthimate',
    title: 'My Goshthimate',
    description: 'Personal space to manage your assigned Goshthi teams.',
    icon: Diversity3,
    color: '#ff9800',
    chipLabel: 'Members',
    component: MyGoshthimate,
  },
  {
    id: 'reports',
    title: 'Reports',
    description: 'Analytics, insights, and downloadable performance reports.',
    icon: Assessment,
    color: '#673ab7',
    chipLabel: 'Insights',
    component: GoshthiReports,
  },
  {
    id: 'group-master',
    title: 'Group Master',
    description: 'Maintain master data for Goshthi group definitions.',
    icon: AccountTree,
    color: '#ef5350',
    chipLabel: 'Setup',
    component: GroupMaster,
  },
  {
    id: 'nirikshak',
    title: 'Nirikshak',
    description: 'Assign and oversee Nirikshak responsibilities and coverage.',
    icon: AdminPanelSettings,
    color: '#26a69a',
    chipLabel: 'Leads',
    component: Nirikshak,
  },
  {
    id: 'member-mapping',
    title: 'Group-Member Mapping',
    description: 'Map sevaks to Goshthi groups with powerful search tools.',
    icon: Hub,
    color: '#ff7043',
    chipLabel: 'Assignments',
    component: GroupMemberMapping,
  },
  {
    id: 'schedule',
    title: 'Goshthi Schedule',
    description: 'Plan sessions, track attendance, and manage reminders.',
    icon: EventAvailable,
    color: '#7e57c2',
    chipLabel: 'Calendar',
    component: GoshthiSchedule,
  },
  {
    id: 'report-submission',
    title: 'Goshthi Report Submission',
    description: 'Collect post-session reports with validation and workflows.',
    icon: CloudUpload,
    color: '#42a5f5',
    chipLabel: 'Updates',
    component: GoshthiReportSubmission,
  },
  {
    id: 'evaluation',
    title: 'Goshthi Evaluation Criteria',
    description: 'Define evaluation standards and track progress over time.',
    icon: ChecklistRtl,
    color: '#ab47bc',
    chipLabel: 'Quality',
    component: GoshthiEvaluationCriteria,
  },
];

export default function GoshthiModule() {
  const [selectedItem, setSelectedItem] = useState(null);

  const handleCardClick = (item) => {
    setSelectedItem(item);
  };

  const handleBack = () => {
    setSelectedItem(null);
  };

  if (selectedItem) {
    const SelectedComponent = selectedItem.component;
    return <SelectedComponent onBack={handleBack} />;
  }

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} color="primary" gutterBottom>
          Goshthi Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Navigate core Goshthi operations through quick access cards. Select a
          module to get started.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {goshthiItems.map((item) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={item.id}>
            <Card
              onClick={() => handleCardClick(item)}
              sx={{
                height: '100%',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderRadius: 3,
                borderTop: `4px solid ${item.color}`,
                transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  boxShadow: 6,
                },
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 2,
                    bgcolor: `${item.color}14`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 2.5,
                  }}
                >
                  <item.icon sx={{ fontSize: 30, color: item.color }} />
                </Box>
                <Typography variant="h6" fontWeight={600} sx={{ mb: 1 }}>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.description}
                </Typography>
              </CardContent>
              <Box sx={{ px: 3, pb: 2, pt: 0 }}>
                <Chip
                  label={item.chipLabel}
                  size="small"
                  sx={{
                    bgcolor: `${item.color}1f`,
                    color: item.color,
                    fontWeight: 600,
                  }}
                />
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

