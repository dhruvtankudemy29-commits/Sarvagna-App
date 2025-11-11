// ============================================
// FILE: FamilyDetails.jsx (Step 3 – Family Detail)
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
  Button,
  Divider,
  IconButton,
} from "@mui/material";
import { FamilyRestroom, AddCircleOutline, Delete } from "@mui/icons-material";

export default function FamilyDetails({ formData, setFormData }) {
  // Handle dynamic list changes
  const handleFamilyChange = (index, field, value) => {
    const updated = [...(formData.family || [])];
    updated[index][field] = value;
    setFormData({ ...formData, family: updated });
  };

  const handleAddFamily = () => {
    setFormData({
      ...formData,
      family: [
        ...(formData.family || []),
        { relationship: "", name: "", mobile: "", email: "", occupation: "" },
      ],
    });
  };

  const handleRemoveFamily = (index) => {
    const updated = [...(formData.family || [])];
    updated.splice(index, 1);
    setFormData({ ...formData, family: updated });
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <FamilyRestroom sx={{ mr: 1, color: "primary.main" }} />
        <Typography variant="h6" fontWeight={600}>
          Family Detail
        </Typography>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Table-like layout */}
      <Grid container spacing={1} sx={{ mb: 1 }}>
        <Grid item xs={2.4}>
          <Typography fontWeight={600} fontSize={14}>
            Relationship
          </Typography>
        </Grid>
        <Grid item xs={2.4}>
          <Typography fontWeight={600} fontSize={14}>
            Name
          </Typography>
        </Grid>
        <Grid item xs={2.4}>
          <Typography fontWeight={600} fontSize={14}>
            Mobile
          </Typography>
        </Grid>
        <Grid item xs={2.4}>
          <Typography fontWeight={600} fontSize={14}>
            Email
          </Typography>
        </Grid>
        <Grid item xs={2.2}>
          <Typography fontWeight={600} fontSize={14}>
            Occupation
          </Typography>
        </Grid>
        <Grid item xs={0.2}></Grid>
      </Grid>

      {(formData.family || []).map((member, index) => (
        <Grid
          container
          spacing={1}
          key={index}
          sx={{ mb: 1, alignItems: "center" }}
        >
          <Grid item xs={2.4}>
            <FormControl fullWidth size="small">
              <Select
                value={member.relationship}
                onChange={(e) =>
                  handleFamilyChange(index, "relationship", e.target.value)
                }
                displayEmpty
              >
                <MenuItem value="">Select Relation</MenuItem>
                <MenuItem value="Father">Father</MenuItem>
                <MenuItem value="Mother">Mother</MenuItem>
                <MenuItem value="Brother">Brother</MenuItem>
                <MenuItem value="Sister">Sister</MenuItem>
                <MenuItem value="Spouse">Spouse</MenuItem>
                <MenuItem value="Child">Child</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={2.4}>
            <TextField
              fullWidth
              size="small"
              value={member.name}
              onChange={(e) =>
                handleFamilyChange(index, "name", e.target.value)
              }
            />
          </Grid>

          <Grid item xs={2.4}>
            <TextField
              fullWidth
              size="small"
              value={member.mobile}
              onChange={(e) =>
                handleFamilyChange(index, "mobile", e.target.value)
              }
            />
          </Grid>

          <Grid item xs={2.4}>
            <TextField
              fullWidth
              size="small"
              value={member.email}
              onChange={(e) =>
                handleFamilyChange(index, "email", e.target.value)
              }
            />
          </Grid>

          <Grid item xs={2.2}>
            <TextField
              fullWidth
              size="small"
              value={member.occupation}
              onChange={(e) =>
                handleFamilyChange(index, "occupation", e.target.value)
              }
            />
          </Grid>

          <Grid item xs={0.2} sx={{ textAlign: "center" }}>
            <IconButton
              color="error"
              onClick={() => handleRemoveFamily(index)}
              size="small"
            >
              <Delete fontSize="small" />
            </IconButton>
          </Grid>
        </Grid>
      ))}

      {/* Add Member Button */}
      <Box sx={{ mt: 2 }}>
        <Button
          variant="contained"
          color="success"
          startIcon={<AddCircleOutline />}
          onClick={handleAddFamily}
        >
          Add New Member
        </Button>
      </Box>
    </Box>
  );
}
