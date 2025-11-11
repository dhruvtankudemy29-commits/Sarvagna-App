// ============================================
// FILE: src/components/registration/modules/SevakRegistration.jsx
// Updated Multi-step Sevak Registration Form
// ============================================

import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Stepper,
  Step,
  StepLabel,
  Paper,
} from '@mui/material';
import {
  NavigateNext,
  NavigateBefore,
} from '@mui/icons-material';

// Import step components
import PersonalInformation from './steps/PersonalInformation';
import EducationDetails from './steps/EducationDetails';
import FamilyDetails from './steps/FamilyDetails';
import ContactDetails from './steps/ContactDetails';
// import Satsang from './steps/Satsang';
// import Other from './steps/Other';

const steps = [
  { label: '1\nPersonal', number: 1, component: PersonalInformation },
  { label: '2\nEducation/Employment', number: 2, component: EducationDetails },
  { label: '3\nFamily', number: 3, component: FamilyDetails },
  { label: '4\nContact', number: 4, component: ContactDetails },
//   { label: '5\nSatsang', number: 5, component: Satsang },
//   { label: '6\nOther', number: 6, component: Other },
];

export default function SevakRegistration({ onBack }) {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    // Personal Information
    talimBatch: '',
    sevakNo: '',
    firstName: '',
    middleName: '',
    lastName: '',
    birthDate: '',
    caste: '',
    bloodGroup: '',
    maritalStatus: '',
    category: '',
    gender: '',
    sevakPhoto: null,
    latestPhoto: null,
    
    // Current Address
    currentAddress: '',
    currentCityArea: '',
    currentDistrict: '',
    currentCountry: '',
    currentKshetra: '',
    currentSantNirdeshak: '',
    currentNirdeshak: '',
    currentMandir: '',
    currentCityVillage: '',
    currentTaluka: '',
    currentState: '',
    currentPincode: '',
    
    // Permanent Address (same as current)
    permanentSameAsCurrent: true,
    permanentTalimKshetra: '',
    permanentSantNirdeshak: '',
    permanentFormSubmittedKshetra: '',
    permanentNirdeshak: '',
    permanentMandir: '',
    
    // Talim Address
    talimSameAsCurrent: true,
    talimNirdeshak: '',
    talimMandir: '',
    
    // Satsangi Referee
    isYTKSevak: false,
    refereeName: '',
    refereeMobile: '',
    refereeCityVillage: '',
    
    // Inspired By
    inspiredIsYTKSevak: false,
    inspiredName: '',
    inspiredMobile: '',
    inspiredCityVillage: '',
  });

  const handleNext = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep(activeStep + 1);
    }
  };

  const handlePrevious = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    }
  };

  const handleSubmit = () => {
    console.log('Submitting form:', formData);
    alert('Registration completed successfully!');
    onBack();
  };

  const CurrentStepComponent = steps[activeStep].component;

  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', p: 3 }}>
      {/* Header */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="h6" fontWeight={600}>
          Sevak Registration
        </Typography>
      </Paper>

      {/* Custom Stepper */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {steps.map((step, index) => (
            <Box
              key={index}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                flex: 1,
                position: 'relative',
              }}
            >
              {/* Step Circle */}
              <Box
                sx={{
                  width: 50,
                  height: 50,
                  borderRadius: '50%',
                  bgcolor: index === activeStep ? 'primary.main' : index < activeStep ? 'success.main' : '#e0e0e0',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 600,
                  fontSize: '1.2rem',
                  mb: 1,
                }}
              >
                {step.number}
              </Box>
              
              {/* Step Label */}
              <Typography
                variant="body2"
                textAlign="center"
                sx={{
                  whiteSpace: 'pre-line',
                  color: index === activeStep ? 'primary.main' : 'text.secondary',
                  fontWeight: index === activeStep ? 600 : 400,
                }}
              >
                {step.label}
              </Typography>

              {/* Connecting Line */}
              {index < steps.length - 1 && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: 25,
                    left: '50%',
                    width: '100%',
                    height: 2,
                    bgcolor: index < activeStep ? 'success.main' : '#e0e0e0',
                    zIndex: 0,
                  }}
                />
              )}
            </Box>
          ))}
        </Box>
      </Paper>

      {/* Step Content */}
      <Paper sx={{ p: 3 }}>
        <CurrentStepComponent
          formData={formData}
          setFormData={setFormData}
        />

        {/* Navigation Buttons */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4, pt: 3, borderTop: '1px solid #e0e0e0' }}>
          <Button
            variant="outlined"
            onClick={handlePrevious}
            disabled={activeStep === 0}
            startIcon={<NavigateBefore />}
            sx={{ px: 4 }}
          >
            Previous
          </Button>

          {activeStep === steps.length - 1 ? (
            <Button
              variant="contained"
              onClick={handleSubmit}
              sx={{ 
                bgcolor: '#4CAF50', 
                '&:hover': { bgcolor: '#45a049' },
                px: 4,
              }}
            >
              Submit
            </Button>
          ) : (
            <Button
              variant="contained"
              onClick={handleNext}
              endIcon={<NavigateNext />}
              sx={{ px: 4 }}
            >
              Next
            </Button>
          )}
        </Box>
      </Paper>
    </Box>
  );
}


                