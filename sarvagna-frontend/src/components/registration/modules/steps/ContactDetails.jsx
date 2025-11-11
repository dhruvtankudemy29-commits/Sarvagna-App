// ============================================
// FILE: ContactDetails.jsx (Step 4 – Contact Detail)
// ============================================

import React from "react";
import {
  Box,
  Typography,
  Grid,
  TextField,
  FormControl,
  Select,
  MenuItem,
  Divider,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { ContactPhone } from "@mui/icons-material";

export default function ContactDetails({ formData, setFormData }) {
  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleCheckbox = (e) => {
    const checked = e.target.checked;
    setFormData({
      ...formData,
      whatsappSameAsPrimary: checked,
      whatsappCode: checked ? formData.mobile1Code : "",
      whatsappNumber: checked ? formData.mobile1 : "",
    });
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <ContactPhone sx={{ mr: 1, color: "primary.main" }} />
        <Typography variant="h6" fontWeight={600}>
          Contact
        </Typography>
      </Box>

      <Divider sx={{ mb: 3 }} />

      {/* Contact Fields */}
      <Grid container spacing={2}>
        {/* Left Column */}
        <Grid item xs={12} md={6}>
          {/* Mobile 1 */}
          <Typography fontSize={14} fontWeight={500} mb={0.5}>
            Mobile 1 :
          </Typography>
          <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
            <FormControl sx={{ width: "30%" }} size="small">
              <Select
                value={formData.mobile1Code || ""}
                onChange={(e) => handleChange("mobile1Code", e.target.value)}
                displayEmpty
              >
                <MenuItem value="">---</MenuItem>
                <MenuItem value="+91">+91</MenuItem>
                <MenuItem value="+1">+1</MenuItem>
                <MenuItem value="+44">+44</MenuItem>
              </Select>
            </FormControl>
            <TextField
              fullWidth
              size="small"
              value={formData.mobile1 || ""}
              onChange={(e) => handleChange("mobile1", e.target.value)}
              placeholder="Mobile 1"
            />
          </Box>

          {/* Office Phone 1 */}
          <Typography fontSize={14} fontWeight={500} mb={0.5}>
            Office Phone 1 :
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder="Office Phone 1"
            value={formData.officePhone1 || ""}
            onChange={(e) => handleChange("officePhone1", e.target.value)}
            sx={{ mb: 2 }}
          />

          {/* Residence Phone 1 */}
          <Typography fontSize={14} fontWeight={500} mb={0.5}>
            Residence Phone 1 :
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder="Residence Phone 1"
            value={formData.residencePhone1 || ""}
            onChange={(e) => handleChange("residencePhone1", e.target.value)}
            sx={{ mb: 2 }}
          />

          {/* Personal Email */}
          <Typography fontSize={14} fontWeight={500} mb={0.5}>
            Personal Email :
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder="Personal Email"
            value={formData.personalEmail || ""}
            onChange={(e) => handleChange("personalEmail", e.target.value)}
            sx={{ mb: 2 }}
          />

          {/* Whatsapp */}
          <Typography fontSize={14} fontWeight={500} mb={0.5}>
            Whatsapp No :
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <FormControl sx={{ width: "30%" }} size="small">
              <Select
                value={formData.whatsappCode || ""}
                onChange={(e) => handleChange("whatsappCode", e.target.value)}
                displayEmpty
              >
                <MenuItem value="">---</MenuItem>
                <MenuItem value="+91">+91</MenuItem>
                <MenuItem value="+1">+1</MenuItem>
                <MenuItem value="+44">+44</MenuItem>
              </Select>
            </FormControl>
            <TextField
              fullWidth
              size="small"
              placeholder="Whatsapp No"
              value={formData.whatsappNumber || ""}
              onChange={(e) => handleChange("whatsappNumber", e.target.value)}
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.whatsappSameAsPrimary || false}
                  onChange={handleCheckbox}
                  size="small"
                />
              }
              label="Same as Primary No"
            />
          </Box>
        </Grid>

        {/* Right Column */}
        <Grid item xs={12} md={6}>
          {/* Mobile 2 */}
          <Typography fontSize={14} fontWeight={500} mb={0.5}>
            Mobile 2 :
          </Typography>
          <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
            <FormControl sx={{ width: "30%" }} size="small">
              <Select
                value={formData.mobile2Code || ""}
                onChange={(e) => handleChange("mobile2Code", e.target.value)}
                displayEmpty
              >
                <MenuItem value="">---</MenuItem>
                <MenuItem value="+91">+91</MenuItem>
                <MenuItem value="+1">+1</MenuItem>
                <MenuItem value="+44">+44</MenuItem>
              </Select>
            </FormControl>
            <TextField
              fullWidth
              size="small"
              value={formData.mobile2 || ""}
              onChange={(e) => handleChange("mobile2", e.target.value)}
              placeholder="Mobile 2"
            />
          </Box>

          {/* Office Phone 2 */}
          <Typography fontSize={14} fontWeight={500} mb={0.5}>
            Office Phone 2 :
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder="Office Phone 2"
            value={formData.officePhone2 || ""}
            onChange={(e) => handleChange("officePhone2", e.target.value)}
            sx={{ mb: 2 }}
          />

          {/* Residence Phone 2 */}
          <Typography fontSize={14} fontWeight={500} mb={0.5}>
            Residence Phone 2 :
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder="Residence Phone 2"
            value={formData.residencePhone2 || ""}
            onChange={(e) => handleChange("residencePhone2", e.target.value)}
            sx={{ mb: 2 }}
          />

          {/* Business Email */}
          <Typography fontSize={14} fontWeight={500} mb={0.5}>
            Business Email :
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder="Business Email"
            value={formData.businessEmail || ""}
            onChange={(e) => handleChange("businessEmail", e.target.value)}
            sx={{ mb: 2 }}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
