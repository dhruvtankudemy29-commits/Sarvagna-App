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
} from "@mui/material";
import { School, Work, AddCircleOutline } from "@mui/icons-material";

export default function EducationEmployment({ formData, setFormData }) {
  // Handlers for dynamic lists
  const handleEducationChange = (index, field, value) => {
    const newList = [...(formData.education || [])];
    newList[index][field] = value;
    setFormData({ ...formData, education: newList });
  };

  const handleAddEducation = () => {
    setFormData({
      ...formData,
      education: [...(formData.education || []), { degree: "", specialization: "", remark: "" }],
    });
  };

  const handleEmploymentChange = (index, field, value) => {
    const newList = [...(formData.employment || [])];
    newList[index][field] = value;
    setFormData({ ...formData, employment: newList });
  };

  const handleAddEmployment = () => {
    setFormData({
      ...formData,
      employment: [
        ...(formData.employment || []),
        { type: "", detail: "", designation: "", remark: "" },
      ],
    });
  };

  return (
    <Box>
      {/* Education Section */}
      <Box sx={{ mb: 5 }}>
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <School sx={{ mr: 1, color: "primary.main" }} />
          <Typography variant="h6" fontWeight={600}>
            Education
          </Typography>
        </Box>

        <Divider sx={{ mb: 2 }} />

        {(formData.education || []).map((edu, index) => (
          <Grid container spacing={2} key={index} sx={{ mb: 1 }}>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth size="small">
                <Select
                  value={edu.degree}
                  onChange={(e) => handleEducationChange(index, "degree", e.target.value)}
                  displayEmpty
                >
                  <MenuItem value="">Select Degree</MenuItem>
                  <MenuItem value="BA">B.A</MenuItem>
                  <MenuItem value="BSc">B.Sc</MenuItem>
                  <MenuItem value="BCom">B.Com</MenuItem>
                  <MenuItem value="MA">M.A</MenuItem>
                  <MenuItem value="MBA">MBA</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={4}>
              <FormControl fullWidth size="small">
                <Select
                  value={edu.specialization}
                  onChange={(e) =>
                    handleEducationChange(index, "specialization", e.target.value)
                  }
                  displayEmpty
                >
                  <MenuItem value="">Select Specialization</MenuItem>
                  <MenuItem value="Science">Science</MenuItem>
                  <MenuItem value="Commerce">Commerce</MenuItem>
                  <MenuItem value="Arts">Arts</MenuItem>
                  <MenuItem value="Engineering">Engineering</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                size="small"
                placeholder="Remark"
                value={edu.remark}
                onChange={(e) => handleEducationChange(index, "remark", e.target.value)}
              />
            </Grid>
          </Grid>
        ))}

        <Button
          variant="contained"
          color="success"
          startIcon={<AddCircleOutline />}
          onClick={handleAddEducation}
          sx={{ mt: 2 }}
        >
          Add New Education
        </Button>
      </Box>

      {/* Employment Section */}
      <Box>
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <Work sx={{ mr: 1, color: "primary.main" }} />
          <Typography variant="h6" fontWeight={600}>
            Employment
          </Typography>
        </Box>

        <Divider sx={{ mb: 2 }} />

        {(formData.employment || []).map((emp, index) => (
          <Grid container spacing={2} key={index} sx={{ mb: 1 }}>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth size="small">
                <Select
                  value={emp.type}
                  onChange={(e) => handleEmploymentChange(index, "type", e.target.value)}
                  displayEmpty
                >
                  <MenuItem value="">Select Employment Type</MenuItem>
                  <MenuItem value="Job">Job</MenuItem>
                  <MenuItem value="Business">Business</MenuItem>
                  <MenuItem value="Student">Student</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                size="small"
                placeholder="Detail"
                value={emp.detail}
                onChange={(e) => handleEmploymentChange(index, "detail", e.target.value)}
              />
            </Grid>

            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                size="small"
                placeholder="Post / Designation"
                value={emp.designation}
                onChange={(e) => handleEmploymentChange(index, "designation", e.target.value)}
              />
            </Grid>

            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                size="small"
                placeholder="Remark"
                value={emp.remark}
                onChange={(e) => handleEmploymentChange(index, "remark", e.target.value)}
              />
            </Grid>
          </Grid>
        ))}

        <Button
          variant="contained"
          color="success"
          startIcon={<AddCircleOutline />}
          onClick={handleAddEmployment}
          sx={{ mt: 2 }}
        >
          Add New Employment
        </Button>
      </Box>
    </Box>
  );
}
