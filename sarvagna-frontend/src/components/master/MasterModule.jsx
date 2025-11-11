import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Paper,
} from '@mui/material';
import {
  Public,
  LocationCity,
  AccountBalance,
  Flag,
  Map,
  LocationOn,
  Business,
  PinDrop,
  Chat,
  Category,
  Bloodtype,
  Wc,
  People,
  Work,
  MeetingRoom,
  School,
  MenuBook,
  EmojiObjects,
  Festival,
  Place,
  Domain,
  Person,
  PlaylistAdd,
} from '@mui/icons-material';

// Import individual master components
import CountryMaster from './masters/CountryMaster';
import StateMaster from './masters/StateMaster';
import DistrictMaster from './masters/DistrictMaster';
import TalukaMaster from './masters/TalukaMaster';
import CityVillageMaster from './masters/CityVillageMaster.jsx';
import CityAreaMaster from './masters/CityAreaMaster';
import PinCodeMaster from './masters/PinCodeMaster';
import CasteMaster from './masters/CasteMaster';
import CategoryMaster from './masters/CategoryMaster';
import BloodGroupMaster from './masters/BloodGroupMaster';
import MaritalStatusMaster from './masters/MaritalStatusMaster';
import RelationshipMaster from './masters/RelationshipMaster';
import EmploymentMaster from './masters/EmploymentMaster';
import TalimBatchMaster from './masters/TalimBatchMaster';
import RoomMaster from './masters/RoomMaster';
import DegreeMaster from './masters/DegreeMaster';
import SpecializationMaster from './masters/SpecializationMaster';
import GradeMaster from './masters/GradeMaster';
import TalentMaster from './masters/TalentMaster';
import RegionMaster from './masters/RegionMaster';
import MandirMaster from './masters/MandirMaster';
import SantNirdeshakMaster from './masters/SantNirdeshakMaster';
import NirdeshakMaster from './masters/NirdeshakMaster';
import KshetraMaster from './masters/KshetraMaster';
import SatsangActivityMaster from './masters/SatsangActivityMaster';
import SatsangDesignationMaster from './masters/SatsangDesignationMaster';
import SantKaryakarDesignationMaster from './masters/SantKaryakarDesignationMaster';
import AddGoshthiTopicTypeMaster from './masters/AddGoshthiTopicTypeMaster';

const masterItems = [
  // Row 1
  { id: 'country', title: 'Country', icon: Public, color: '#4CAF50', component: CountryMaster },
  { id: 'state', title: 'State', icon: Flag, color: '#2196F3', component: StateMaster },
  { id: 'district', title: 'District', icon: Map, color: '#FF9800', component: DistrictMaster },
  { id: 'taluka', title: 'Taluka', icon: AccountBalance, color: '#9C27B0', component: TalukaMaster },
  { id: 'city-village', title: 'City/Village', icon: LocationCity, color: '#F44336', component: CityVillageMaster },
  
  // Row 2
  { id: 'city-area', title: 'City Area', icon: Business, color: '#00BCD4', component: CityAreaMaster },
  { id: 'pin-code', title: 'Pin Code', icon: PinDrop, color: '#FF5722', component: PinCodeMaster },
  { id: 'caste', title: 'Caste', icon: Chat, color: '#607D8B', component: CasteMaster },
  { id: 'category', title: 'Category', icon: Category, color: '#795548', component: CategoryMaster },
  { id: 'blood-group', title: 'Blood Group', icon: Bloodtype, color: '#E91E63', component: BloodGroupMaster },
  
  // Row 3
  { id: 'marital-status', title: 'Marital Status', icon: Wc, color: '#673AB7', component: MaritalStatusMaster },
  { id: 'relationship', title: 'Relationship', icon: People, color: '#3F51B5', component: RelationshipMaster },
  { id: 'employment', title: 'Employment', icon: Work, color: '#009688', component: EmploymentMaster },
  { id: 'talim-batch', title: 'Talim Batch', icon: Chat, color: '#4CAF50', component: TalimBatchMaster },
  { id: 'room', title: 'Room', icon: MeetingRoom, color: '#FF9800', component: RoomMaster },
  
  // Row 4
  { id: 'degree', title: 'Degree', icon: School, color: '#2196F3', component: DegreeMaster },
  { id: 'specialization', title: 'Specialization', icon: MenuBook, color: '#9C27B0', component: SpecializationMaster },
  { id: 'grade', title: 'Grade', icon: School, color: '#F44336', component: GradeMaster },
  { id: 'talent', title: 'Talent', icon: EmojiObjects, color: '#00BCD4', component: TalentMaster },
  { id: 'region', title: 'Region', icon: Chat, color: '#FF5722', component: RegionMaster },
  
  // Row 5
  { id: 'mandir', title: 'Mandir', icon: Festival, color: '#607D8B', component: MandirMaster },
  { id: 'sant-nirdeshak', title: 'Sant Nirdeshak', icon: Person, color: '#795548', component: SantNirdeshakMaster },
  { id: 'nirdeshak', title: 'Nirdeshak', icon: Chat, color: '#E91E63', component: NirdeshakMaster },
  { id: 'kshetra', title: 'Kshetra', icon: Place, color: '#673AB7', component: KshetraMaster },
  { id: 'satsang-activity', title: 'Satsang Activity', icon: Chat, color: '#3F51B5', component: SatsangActivityMaster },
  
  // Row 6
  { id: 'satsang-designation', title: 'Satsang Designation', icon: Domain, color: '#009688', component: SatsangDesignationMaster },
  { id: 'sant-karyakar', title: 'Sant Karyakar Designation', icon: Person, color: '#4CAF50', component: SantKaryakarDesignationMaster },
  { id: 'goshthi-topic', title: 'Add Goshthi Topic Type', icon: PlaylistAdd, color: '#FF9800', component: AddGoshthiTopicTypeMaster },
];

export default function MasterModule() {
  const [selectedMaster, setSelectedMaster] = useState(null);

  const handleCardClick = (item) => {
    setSelectedMaster(item);
  };

  const handleBack = () => {
    setSelectedMaster(null);
  };

  // If a master is selected, show its component
  if (selectedMaster) {
    const SelectedComponent = selectedMaster.component;
    return <SelectedComponent onBack={handleBack} />;
  }

  // Otherwise, show the card grid
  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} color="primary" gutterBottom>
          Master Data Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage all master data for the YTK Sarvagna system
        </Typography>
      </Box>

      {/* Master Cards Grid */}
      <Grid container spacing={3}>
        {masterItems.map((item) => (
          <Grid item xs={12} sm={6} md={4} lg={2.4} key={item.id}>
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
                  py: 3,
                  minHeight: 140,
                }}
              >
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: '12px',
                    bgcolor: `${item.color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 2,
                  }}
                >
                  <item.icon sx={{ fontSize: 32, color: item.color }} />
                </Box>
                <Typography
                  variant="subtitle1"
                  fontWeight={600}
                  color="text.primary"
                >
                  {item.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

