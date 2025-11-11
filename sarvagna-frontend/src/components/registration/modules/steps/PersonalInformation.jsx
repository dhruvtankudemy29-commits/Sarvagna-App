
// ============================================
// FILE: src/components/registration/modules/steps/PersonalInformation.jsx
// Complete Step 1 with all fields
// ============================================

import React from 'react';
import {
  Box,
  Typography,
  TextField,
  FormControl,
  Select,
  MenuItem,
  Grid,
  Checkbox,
  FormControlLabel,
  Avatar,
  Button,
  Divider,
} from '@mui/material';
import { CloudUpload, Person } from '@mui/icons-material';

export default function PersonalInformation({ formData, setFormData }) {
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckboxChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.checked,
    });
  };

  const handleFileUpload = (e, fieldName) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({
        ...formData,
        [fieldName]: URL.createObjectURL(file),
      });
    }
  };

  return (
    <Box>
      {/* Personal Information Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Person sx={{ mr: 1 }} />
          <Typography variant="h6" fontWeight={600}>
            Personal Information
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* Talim Batch */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>
                Talim Batch <span style={{ color: 'red' }}>*</span>
              </Typography>
              <FormControl fullWidth size="small">
                <Select
                  name="talimBatch"
                  value={formData.talimBatch}
                  onChange={handleChange}
                  displayEmpty
                >
                  <MenuItem value="">Select</MenuItem>
                  <MenuItem value="2025-Second">2025-Second</MenuItem>
                  <MenuItem value="2025-First">2025-First</MenuItem>
                  <MenuItem value="2024-Second">2024-Second</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Grid>

          {/* Sevak No */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>
                Sevak No <span style={{ color: 'red' }}>*</span>
              </Typography>
              <TextField
                fullWidth
                name="sevakNo"
                placeholder="Sevak No"
                value={formData.sevakNo}
                onChange={handleChange}
                size="small"
                disabled
                sx={{ bgcolor: '#f5f5f5' }}
              />
            </Box>
          </Grid>

          {/* First Name */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>
                First Name <span style={{ color: 'red' }}>*</span>
              </Typography>
              <TextField
                fullWidth
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                size="small"
              />
            </Box>
          </Grid>

          {/* Middle Name */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>
                Middle Name <span style={{ color: 'red' }}>*</span>
              </Typography>
              <TextField
                fullWidth
                name="middleName"
                placeholder="Middle Name"
                value={formData.middleName}
                onChange={handleChange}
                size="small"
              />
            </Box>
          </Grid>

          {/* Last Name */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>
                Last Name <span style={{ color: 'red' }}>*</span>
              </Typography>
              <TextField
                fullWidth
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                size="small"
              />
            </Box>
          </Grid>

          {/* Birth Date */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>
                Birth Date <span style={{ color: 'red' }}>*</span>
              </Typography>
              <TextField
                fullWidth
                name="birthDate"
                type="date"
                placeholder="dd-mm-yyyy"
                value={formData.birthDate}
                onChange={handleChange}
                size="small"
                InputLabelProps={{ shrink: true }}
              />
            </Box>
          </Grid>

          {/* Caste */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Caste</Typography>
              <FormControl fullWidth size="small">
                <Select
                  name="caste"
                  value={formData.caste}
                  onChange={handleChange}
                  displayEmpty
                >
                  <MenuItem value="">Select Caste</MenuItem>
                  <MenuItem value="General">General</MenuItem>
                  <MenuItem value="OBC">OBC</MenuItem>
                  <MenuItem value="SC">SC</MenuItem>
                  <MenuItem value="ST">ST</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Grid>

          {/* Category */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Category</Typography>
              <FormControl fullWidth size="small">
                <Select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  displayEmpty
                >
                  <MenuItem value="">Select Category</MenuItem>
                  <MenuItem value="Student">Student</MenuItem>
                  <MenuItem value="Professional">Professional</MenuItem>
                  <MenuItem value="Business">Business</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Grid>

          {/* Blood Group */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Blood Group</Typography>
              <FormControl fullWidth size="small">
                <Select
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                  displayEmpty
                >
                  <MenuItem value="">Select Blood Group</MenuItem>
                  <MenuItem value="A+">A+</MenuItem>
                  <MenuItem value="A-">A-</MenuItem>
                  <MenuItem value="B+">B+</MenuItem>
                  <MenuItem value="B-">B-</MenuItem>
                  <MenuItem value="O+">O+</MenuItem>
                  <MenuItem value="O-">O-</MenuItem>
                  <MenuItem value="AB+">AB+</MenuItem>
                  <MenuItem value="AB-">AB-</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Grid>

          {/* Gender */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Gender</Typography>
              <FormControl fullWidth size="small">
                <Select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  displayEmpty
                >
                  <MenuItem value="">Select</MenuItem>
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Grid>

          {/* Marital Status */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Marital Status</Typography>
              <FormControl fullWidth size="small">
                <Select
                  name="maritalStatus"
                  value={formData.maritalStatus}
                  onChange={handleChange}
                  displayEmpty
                >
                  <MenuItem value="">Select</MenuItem>
                  <MenuItem value="SINGLE">SINGLE</MenuItem>
                  <MenuItem value="MARRIED">MARRIED</MenuItem>
                  <MenuItem value="DIVORCED">DIVORCED</MenuItem>
                  <MenuItem value="WIDOWED">WIDOWED</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Grid>

          {/* Photo Upload Section */}
          <Grid item xs={12}>
            <Grid container spacing={3}>
              {/* Sevak Photo */}
              <Grid item xs={12} md={6}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography sx={{ mb: 2 }}>Sevak Photo</Typography>
                  <Box
                    sx={{
                      width: 150,
                      height: 150,
                      margin: '0 auto',
                      border: '2px dashed #ccc',
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: '#f5f5f5',
                      overflow: 'hidden',
                    }}
                  >
                    {formData.sevakPhoto ? (
                      <img
                        src={formData.sevakPhoto}
                        alt="Sevak"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <Person sx={{ fontSize: 80, color: '#999' }} />
                    )}
                  </Box>
                  <Button
                    component="label"
                    variant="outlined"
                    size="small"
                    sx={{ mt: 2 }}
                  >
                    Upload
                    <input
                      type="file"
                      hidden
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, 'sevakPhoto')}
                    />
                  </Button>
                </Box>
              </Grid>

              {/* Latest Photo */}
              <Grid item xs={12} md={6}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography sx={{ mb: 2 }}>Latest Photo</Typography>
                  <Box
                    sx={{
                      width: 150,
                      height: 150,
                      margin: '0 auto',
                      border: '2px dashed #ccc',
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: '#f5f5f5',
                      overflow: 'hidden',
                    }}
                  >
                    {formData.latestPhoto ? (
                      <img
                        src={formData.latestPhoto}
                        alt="Latest"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <Person sx={{ fontSize: 80, color: '#999' }} />
                    )}
                  </Box>
                  <Button
                    component="label"
                    variant="outlined"
                    size="small"
                    sx={{ mt: 2 }}
                  >
                    Upload
                    <input
                      type="file"
                      hidden
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, 'latestPhoto')}
                    />
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>

      <Divider sx={{ my: 4 }} />

      {/* Current Address Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Person sx={{ mr: 1 }} />
          <Typography variant="h6" fontWeight={600}>
            Current Address
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* Address */}
          <Grid item xs={12}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
              <Typography sx={{ minWidth: 120, pt: 1 }}>Address</Typography>
              <TextField
                fullWidth
                name="currentAddress"
                placeholder="Enter Current Address"
                value={formData.currentAddress}
                onChange={handleChange}
                multiline
                rows={2}
                size="small"
              />
            </Box>
          </Grid>

          {/* City/Village */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>City/Village</Typography>
              <FormControl fullWidth size="small">
                <Select
                  name="currentCityVillage"
                  value={formData.currentCityVillage}
                  onChange={handleChange}
                  displayEmpty
                >
                  <MenuItem value="">Select City</MenuItem>
                  <MenuItem value="Rajkot">Rajkot</MenuItem>
                  <MenuItem value="Ahmedabad">Ahmedabad</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Grid>

          {/* City Area */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>City Area</Typography>
              <FormControl fullWidth size="small">
                <Select
                  name="currentCityArea"
                  value={formData.currentCityArea}
                  onChange={handleChange}
                  displayEmpty
                >
                  <MenuItem value="">Select City Area</MenuItem>
                  <MenuItem value="Area 1">Area 1</MenuItem>
                  <MenuItem value="Area 2">Area 2</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Grid>

          {/* District */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>District</Typography>
              <TextField
                fullWidth
                name="currentDistrict"
                value={formData.currentDistrict}
                onChange={handleChange}
                size="small"
                disabled
                sx={{ bgcolor: '#f5f5f5' }}
              />
            </Box>
          </Grid>

          {/* Taluka */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Taluka</Typography>
              <TextField
                fullWidth
                name="currentTaluka"
                value={formData.currentTaluka}
                onChange={handleChange}
                size="small"
                disabled
                sx={{ bgcolor: '#f5f5f5' }}
              />
            </Box>
          </Grid>

          {/* Country */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Country</Typography>
              <TextField
                fullWidth
                name="currentCountry"
                value={formData.currentCountry}
                onChange={handleChange}
                size="small"
                disabled
                sx={{ bgcolor: '#f5f5f5' }}
              />
            </Box>
          </Grid>

          {/* State */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>State</Typography>
              <TextField
                fullWidth
                name="currentState"
                value={formData.currentState}
                onChange={handleChange}
                size="small"
                disabled
                sx={{ bgcolor: '#f5f5f5' }}
              />
            </Box>
          </Grid>

          {/* Pincode */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Pincode</Typography>
              <FormControl fullWidth size="small">
                <Select
                  name="currentPincode"
                  value={formData.currentPincode}
                  onChange={handleChange}
                  displayEmpty
                >
                  <MenuItem value="">Select Pincode</MenuItem>
                  <MenuItem value="360001">360001</MenuItem>
                  <MenuItem value="360002">360002</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Grid>

          {/* Current Kshetra */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Current Kshetra</Typography>
              <FormControl fullWidth size="small">
                <Select
                  name="currentKshetra"
                  value={formData.currentKshetra}
                  onChange={handleChange}
                  displayEmpty
                >
                  <MenuItem value="">Select Current Kshetra</MenuItem>
                  <MenuItem value="Kshetra 1">Kshetra 1</MenuItem>
                  <MenuItem value="Kshetra 2">Kshetra 2</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Grid>

          {/* Sant Nirdeshak */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Sant Nirdeshak</Typography>
              <TextField
                fullWidth
                name="currentSantNirdeshak"
                value={formData.currentSantNirdeshak}
                onChange={handleChange}
                size="small"
                disabled
                sx={{ bgcolor: '#f5f5f5' }}
              />
            </Box>
          </Grid>

          {/* Nirdeshak */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Nirdeshak</Typography>
              <TextField
                fullWidth
                name="currentNirdeshak"
                value={formData.currentNirdeshak}
                onChange={handleChange}
                size="small"
                disabled
                sx={{ bgcolor: '#f5f5f5' }}
              />
            </Box>
          </Grid>

          {/* Mandir */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Mandir</Typography>
              <TextField
                fullWidth
                name="currentMandir"
                value={formData.currentMandir}
                onChange={handleChange}
                size="small"
                disabled
                sx={{ bgcolor: '#f5f5f5' }}
              />
            </Box>
          </Grid>
        </Grid>
      </Box>

      <Divider sx={{ my: 4 }} />

      {/* Permanent Address Section */}
      <Box sx={{ mb: 4 }}>
        <FormControlLabel
          control={
            <Checkbox
              name="permanentSameAsCurrent"
              checked={formData.permanentSameAsCurrent}
              onChange={handleCheckboxChange}
              color="primary"
            />
          }
          label="is PERMANENT ADDRESS same as CURRENT ADDRESS"
        />

        <Grid container spacing={3} sx={{ mt: 2 }}>
          {/* Talim Kshetra */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Talim Kshetra</Typography>
              <FormControl fullWidth size="small">
                <Select
                  name="permanentTalimKshetra"
                  value={formData.permanentTalimKshetra}
                  onChange={handleChange}
                  displayEmpty
                  disabled={formData.permanentSameAsCurrent}
                >
                  <MenuItem value="">Select Talim Kshetra</MenuItem>
                  <MenuItem value="Kshetra 1">Kshetra 1</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Grid>

          {/* Sant Nirdeshak */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Sant Nirdeshak</Typography>
              <TextField
                fullWidth
                name="permanentSantNirdeshak"
                value={formData.permanentSantNirdeshak}
                onChange={handleChange}
                size="small"
                disabled
                sx={{ bgcolor: '#f5f5f5' }}
              />
            </Box>
          </Grid>

          {/* Form Submitted Kshetra */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 150 }}>Form Submitted [Kshetra]</Typography>
              <FormControl fullWidth size="small">
                <Select
                  name="permanentFormSubmittedKshetra"
                  value={formData.permanentFormSubmittedKshetra}
                  onChange={handleChange}
                  displayEmpty
                  disabled={formData.permanentSameAsCurrent}
                >
                  <MenuItem value="">Select Kshetra</MenuItem>
                  <MenuItem value="Kshetra 1">Kshetra 1</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Grid>

                   {/* Nirdeshak */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Nirdeshak</Typography>
              <TextField
                fullWidth
                name="permanentNirdeshak"
                value={formData.permanentNirdeshak}
                onChange={handleChange}
                size="small"
                disabled
                sx={{ bgcolor: '#f5f5f5' }}
              />
            </Box>
          </Grid>

          {/* Mandir */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Mandir</Typography>
              <TextField
                fullWidth
                name="permanentMandir"
                value={formData.permanentMandir}
                onChange={handleChange}
                size="small"
                disabled
                sx={{ bgcolor: '#f5f5f5' }}
              />
            </Box>
          </Grid>
        </Grid>
      </Box>

      <Divider sx={{ my: 4 }} />

      {/* Talim Address Section */}
      <Box sx={{ mb: 4 }}>
        <FormControlLabel
          control={
            <Checkbox
              name="talimSameAsCurrent"
              checked={formData.talimSameAsCurrent}
              onChange={handleCheckboxChange}
              color="primary"
            />
          }
          label="is TALIM ADDRESS same as CURRENT ADDRESS"
        />

        <Grid container spacing={3} sx={{ mt: 2 }}>
          {/* Talim Kshetra */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Talim Kshetra</Typography>
              <FormControl fullWidth size="small">
                <Select
                  name="talimKshetra"
                  value={formData.talimKshetra}
                  onChange={handleChange}
                  displayEmpty
                  disabled={formData.talimSameAsCurrent}
                >
                  <MenuItem value="">Select Talim Kshetra</MenuItem>
                  <MenuItem value="Kshetra 1">Kshetra 1</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Grid>

          {/* Sant Nirdeshak */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Sant Nirdeshak</Typography>
              <TextField
                fullWidth
                name="talimSantNirdeshak"
                value={formData.talimSantNirdeshak}
                onChange={handleChange}
                size="small"
                disabled
                sx={{ bgcolor: '#f5f5f5' }}
              />
            </Box>
          </Grid>

          {/* Nirdeshak */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Nirdeshak</Typography>
              <TextField
                fullWidth
                name="talimNirdeshak"
                value={formData.talimNirdeshak}
                onChange={handleChange}
                size="small"
                disabled
                sx={{ bgcolor: '#f5f5f5' }}
              />
            </Box>
          </Grid>

          {/* Mandir */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ minWidth: 120 }}>Mandir</Typography>
              <TextField
                fullWidth
                name="talimMandir"
                value={formData.talimMandir}
                onChange={handleChange}
                size="small"
                disabled
                sx={{ bgcolor: '#f5f5f5' }}
              />
            </Box>
          </Grid>
        </Grid>
      </Box>

      <Divider sx={{ my: 4 }} />

      {/* Satsangi Referee Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Person sx={{ mr: 1 }} />
          <Typography variant="h6" fontWeight={600}>
            Satsangi Referee
          </Typography>
        </Box>

        <FormControlLabel
          control={
            <Checkbox
              name="isYTKSevak"
              checked={formData.isYTKSevak}
              onChange={handleCheckboxChange}
              color="primary"
            />
          }
          label="YTK Sevak"
        />

        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              name="refereeName"
              label="Name"
              value={formData.refereeName}
              onChange={handleChange}
              size="small"
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <FormControl fullWidth size="small">
              <Select
                name="refereeCityVillage"
                value={formData.refereeCityVillage}
                onChange={handleChange}
                displayEmpty
              >
                <MenuItem value="">Select City/Village</MenuItem>
                <MenuItem value="Rajkot">Rajkot</MenuItem>
                <MenuItem value="Ahmedabad">Ahmedabad</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              name="refereeMobile"
              label="Mobile No"
              value={formData.refereeMobile}
              onChange={handleChange}
              size="small"
            />
          </Grid>
        </Grid>
      </Box>

      <Divider sx={{ my: 4 }} />

      {/* Inspired By Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Person sx={{ mr: 1 }} />
          <Typography variant="h6" fontWeight={600}>
            Inspired By
          </Typography>
        </Box>

        <FormControlLabel
          control={
            <Checkbox
              name="inspiredIsYTKSevak"
              checked={formData.inspiredIsYTKSevak}
              onChange={handleCheckboxChange}
              color="primary"
            />
          }
          label="YTK Sevak"
        />

        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              name="inspiredName"
              label="Name"
              value={formData.inspiredName}
              onChange={handleChange}
              size="small"
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <FormControl fullWidth size="small">
              <Select
                name="inspiredCityVillage"
                value={formData.inspiredCityVillage}
                onChange={handleChange}
                displayEmpty
              >
                <MenuItem value="">Select City/Village</MenuItem>
                <MenuItem value="Rajkot">Rajkot</MenuItem>
                <MenuItem value="Ahmedabad">Ahmedabad</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              name="inspiredMobile"
              label="Mobile No"
              value={formData.inspiredMobile}
              onChange={handleChange}
              size="small"
            />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

