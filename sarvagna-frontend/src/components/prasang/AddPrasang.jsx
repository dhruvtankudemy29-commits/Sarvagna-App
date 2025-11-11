
import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Button, Card, CardContent, TextField, Select, MenuItem,
  FormControl, InputLabel, Grid, Breadcrumbs, Link
} from '@mui/material';
import {
  Save, Cancel, NavigateNext, Home as HomeIcon, Visibility as ViewIcon
} from '@mui/icons-material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RichTextEditor = (props) => (
  <TextField
    fullWidth
    multiline
    rows={10}
    variant="outlined"
    placeholder="Description"
    name={props.name}
    value={props.value}
    onChange={props.onChange}
  />
);

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function AddPrasang(props) {
  const { onCancel, onSaved } = props || {};
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    talim_batch_id: '',
    sevak_id: '',
    prasang_date: new Date().toISOString().split('T')[0],
    prasang_title: '',
    vishay: '',
    description: '',
    status: 'New',
    grade_id: '',
    remark: '',
    created_id: 5 // This should come from your auth context/user session
  });

  const [attachment, setAttachment] = useState(null);
  const [talimBatches, setTalimBatches] = useState([]); // Always array
  const [sevaks, setSevaks] = useState([]);
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch all dropdowns
  useEffect(() => {
    fetchTalimBatches();
    fetchSevaks();
    fetchGrades();
  }, []);

  // Fetch Grades
  const fetchGrades = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/grade/list`);
      console.log('Grades API response:', response.data);

      let gradeList = [];
      if (Array.isArray(response.data)) {
        gradeList = response.data;
      } else if (Array.isArray(response.data.data)) {
        gradeList = response.data.data;
      }

      setGrades(gradeList);
    } catch (err) {
      console.error('Error fetching grades:', err);
      setGrades([]);
    }
  };

  // 🔸 Fetch Talim Batches safely
  const fetchTalimBatches = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/talim-batch/list`);
      console.log('Talim batch API response:', response.data);

      // ✅ Safely extract array
      let batches = [];
      if (Array.isArray(response.data)) {
        batches = response.data;
      } else if (Array.isArray(response.data.data)) {
        batches = response.data.data;
      } else if (Array.isArray(response.data.batches)) {
        batches = response.data.batches;
      }

      setTalimBatches(batches);
    } catch (err) {
      console.error('Error fetching talim batches:', err);
      setTalimBatches([]); // Always fallback to array
    }
  };

  // 🔸 Fetch Sevaks safely
  const fetchSevaks = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/sevak/list`);
      console.log('Sevak API response:', response.data);

      let sevakList = [];
      if (Array.isArray(response.data)) {
        sevakList = response.data;
      } else if (Array.isArray(response.data.data)) {
        sevakList = response.data.data;
      } else if (Array.isArray(response.data.sevaks)) {
        sevakList = response.data.sevaks;
      }

      setSevaks(sevakList);
    } catch (err) {
      console.error('Error fetching sevaks:', err);
      setSevaks([]);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDescriptionChange = (e) => {
    setFormData((prev) => ({ ...prev, description: e.target.value }));
  };

  const handleFileChange = (e) => {
    setAttachment(e.target.files[0]);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.talim_batch_id || !formData.sevak_id || !formData.prasang_title) {
      alert('Please fill all required fields (*).');
      return;
    }

    setLoading(true);
    setError('');

    const data = new FormData();
    data.append('talim_batch_id', formData.talim_batch_id);
    data.append('sevak_id', formData.sevak_id);
    data.append('prasang_date', formData.prasang_date);
    data.append('prasang_title', formData.prasang_title);
    data.append('vishay', formData.vishay);
    data.append('description', formData.description);
    data.append('status', formData.status);
    data.append('grade_id', formData.grade_id);
    data.append('remark', formData.remark);
    data.append('created_id', formData.created_id);
    if (attachment) {
      data.append('attachement', attachment);
      data.append('original_attachement', attachment.name);
    }

    try {
      await axios.post(`${API_BASE_URL}/prasang/add`, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      alert('Prasang saved successfully!');
      if (typeof onSaved === 'function') onSaved();
      else navigate('/prasang');
    } catch (err) {
      console.error('Error saving prasang:', err);
      setError('Failed to save prasang. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (typeof onCancel === 'function') onCancel();
    else navigate('/prasang');
  };

  return (
    <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
      {/* Breadcrumbs */}
      <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 2 }}>
        <Link
          component="button"
          variant="body1"
          onClick={() => navigate('/')}
          sx={{
            display: 'flex',
            alignItems: 'center',
            color: 'primary.main',
            textDecoration: 'none',
            '&:hover': { textDecoration: 'underline' },
          }}
        >
          <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          Home
        </Link>
        <Link
          component="button"
          variant="body1"
          onClick={() => navigate('/prasang')}
          sx={{ color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
        >
          Prasang
        </Link>
        <Typography color="text.primary">Add Prasang</Typography>
      </Breadcrumbs>

      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" fontWeight={600}>
          Add Prasang
        </Typography>
        <Button variant="contained" startIcon={<ViewIcon />} onClick={handleCancel}>
          View Prasang List
        </Button>
      </Box>

      {/* Form Card */}
      <Card sx={{ boxShadow: 1 }}>
        <CardContent sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
          <Box component="form" onSubmit={handleSave}>
            <Grid container spacing={3}>
              {/* Talim Batch */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth required>
                  <InputLabel>Talim Batch</InputLabel>
                  <Select
                    name="talim_batch_id"
                    value={formData.talim_batch_id}
                    label="Talim Batch"
                    onChange={handleChange}
                  >
                    <MenuItem value="">
                      <em>-- Select Batch --</em>
                    </MenuItem>
                    {Array.isArray(talimBatches) &&
                      talimBatches.map((batch) => (
                        <MenuItem key={batch.talim_batch_id} value={batch.talim_batch_id}>
                          {batch.talim_year} - {batch.talim_batch === 'F' ? 'First' : 'Second'}
                        </MenuItem>
                      ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Sevak */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth required>
                  <InputLabel>Sevak</InputLabel>
                  <Select
                    name="sevak_id"
                    value={formData.sevak_id}
                    label="Sevak"
                    onChange={handleChange}
                  >
                    <MenuItem value="">
                      <em>-- Select Sevak Name --</em>
                    </MenuItem>
                    {Array.isArray(sevaks) &&
                      sevaks.map((sevak) => (
                        <MenuItem key={sevak.sevak_id} value={sevak.sevak_id}>
                          {sevak.ytk_id} - {sevak.first_name} {sevak.last_name}
                        </MenuItem>
                      ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Date */}
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  required
                  name="prasang_date"
                  label="Prasang Date"
                  type="date"
                  value={formData.prasang_date}
                  onChange={handleChange}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              {/* Title */}
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  required
                  name="prasang_title"
                  label="Prasang Title"
                  placeholder="Prasang Title"
                  value={formData.prasang_title}
                  onChange={handleChange}
                />
              </Grid>

              {/* Vishay */}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name="vishay"
                  label="Vishay"
                  placeholder="Vishay"
                  value={formData.vishay}
                  onChange={handleChange}
                />
              </Grid>

              {/* Description */}
              <Grid item xs={12}>
                <Typography sx={{ mb: 1, fontWeight: 500, color: 'text.secondary' }}>
                  Description
                </Typography>
                <RichTextEditor
                  name="description"
                  value={formData.description}
                  onChange={handleDescriptionChange}
                />
              </Grid>

              {/* Grade */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Grade</InputLabel>
                  <Select
                    name="grade_id"
                    value={formData.grade_id}
                    label="Grade"
                    onChange={handleChange}
                  >
                    <MenuItem value=""><em>-- Select Grade --</em></MenuItem>
                    {Array.isArray(grades) &&
                      grades.map((grade) => (
                        <MenuItem key={grade.grade_id} value={grade.grade_id}>
                          {grade.grade_name}
                        </MenuItem>
                      ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Remark */}
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  name="remark"
                  label="Remark"
                  placeholder="Add your remarks here"
                  value={formData.remark}
                  onChange={handleChange}
                />
              </Grid>

              {/* Attachment */}
              <Grid item xs={12}>
                <Typography sx={{ mb: 1, fontWeight: 500, color: 'text.secondary' }}>
                  Attachment
                </Typography>
                <TextField
                  fullWidth
                  name="attachement"
                  type="file"
                  onChange={handleFileChange}
                  size="small"
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              {/* Buttons */}
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
                  <Button
                    variant="contained"
                    startIcon={<Save />}
                    type="submit"
                    disabled={loading}
                    sx={{
                      bgcolor: '#7c4dff',
                      '&:hover': { bgcolor: '#651fff' },
                      textTransform: 'none',
                      px: 3,
                    }}
                  >
                    {loading ? 'Saving...' : 'Save'}
                  </Button>
                  <Button
                    variant="contained"
                    startIcon={<Cancel />}
                    onClick={handleCancel}
                    disabled={loading}
                    sx={{
                      bgcolor: '#616161',
                      '&:hover': { bgcolor: '#424242' },
                      textTransform: 'none',
                      px: 3,
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}