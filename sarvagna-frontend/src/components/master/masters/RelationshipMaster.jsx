import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  TextField,
  Select,
  MenuItem,
  Grid,
  Breadcrumbs,
  Link,
  CircularProgress,
  Paper,
} from "@mui/material";
import {
  Edit,
  Delete,
  Save,
  Cancel,
  NavigateNext,
} from "@mui/icons-material";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

export default function RelationshipMaster({ onBack }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [formData, setFormData] = useState({
    relationship_id: null,
    relationship_name: "",
  });

  const [relationships, setRelationships] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch relationship list
  useEffect(() => {
    fetchRelationships();
  }, []);

  const fetchRelationships = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/relationship/list`);
      setRelationships(response.data);
    } catch (err) {
      console.error("Error fetching relationships:", err);
      toast.error("Failed to load relationships");
    } finally {
      setLoading(false);
    }
  };

  // Handle form change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle save or update
  const handleSave = async () => {
    if (!formData.relationship_name.trim()) {
      toast.warning("Please enter a relationship name");
      return;
    }

    setLoading(true);
    try {
      if (formData.relationship_id) {
        // Update
        await axios.post(
          `${API_BASE_URL}/relationship/update/${formData.relationship_id}`,
          { relationship_name: formData.relationship_name }
        );
        toast.success("Relationship updated successfully");
      } else {
        // Add
        await axios.post(`${API_BASE_URL}/relationship/addRelationship`, {
          relationship_name: formData.relationship_name,
          created_id: 1, // Replace with logged-in user id
        });
        toast.success("Relationship added successfully");
      }

      handleCancel();
      fetchRelationships();
    } catch (err) {
      console.error("Error saving relationship:", err);
      toast.error(err.response?.data?.message || "Failed to save relationship");
    } finally {
      setLoading(false);
    }
  };

  // Handle edit
  const handleEdit = async (relationship) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/relationship/${relationship.relationship_id}`
      );
      setFormData({
        relationship_id: response.data.relationship_id,
        relationship_name: response.data.relationship_name,
      });
    } catch (err) {
      console.error("Error loading relationship:", err);
      toast.error("Failed to load relationship details");
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this relationship?")) {
      return;
    }

    setLoading(true);
    try {
      await axios.delete(`${API_BASE_URL}/relationship/delete/${id}`);
      toast.success("Relationship deleted successfully");
      fetchRelationships();
    } catch (err) {
      console.error("Error deleting relationship:", err);
      toast.error(err.response?.data?.message || "Failed to delete relationship");
    } finally {
      setLoading(false);
    }
  };

  // Handle cancel/reset
  const handleCancel = () => {
    setFormData({
      relationship_id: null,
      relationship_name: "",
    });
  };

  // Filtered data
  const filteredRelationships = relationships.filter((r) =>
    r.relationship_name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar theme="colored" />

      {/* Breadcrumbs */}
      <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 2 }}>
        <Link
          component="button"
          variant="body1"
          onClick={onBack}
          sx={{
            color: "primary.main",
            textDecoration: "none",
            "&:hover": { textDecoration: "underline" },
          }}
        >
          Home
        </Link>
        <Link
          component="button"
          variant="body1"
          onClick={onBack}
          sx={{
            color: "primary.main",
            textDecoration: "none",
            "&:hover": { textDecoration: "underline" },
          }}
        >
          Master
        </Link>
        <Typography color="text.primary">Relationship</Typography>
      </Breadcrumbs>

      {/* Page Title */}
      <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
        Relationship
      </Typography>

      {/* Form Section */}
      <Card sx={{ mb: 3, boxShadow: 1 }}>
        <CardContent sx={{ p: 3 }}>
          <Grid container spacing={3}>
            {/* Relationship Name */}
            <Grid item xs={12} md={6}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Typography sx={{ minWidth: 150, fontWeight: 500 }}>
                  Relationship
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  name="relationship_name"
                  placeholder="Relationship name"
                  value={formData.relationship_name}
                  onChange={handleChange}
                  disabled={loading}
                />
              </Box>
            </Grid>

            {/* Buttons */}
            <Grid item xs={12} md={6}>
              <Box sx={{ display: "flex", gap: 2 }}>
                <Button
                  variant="contained"
                  startIcon={loading ? <CircularProgress size={20} /> : <Save />}
                  onClick={handleSave}
                  disabled={loading}
                  sx={{
                    bgcolor: "#7c4dff",
                    "&:hover": { bgcolor: "#651fff" },
                    textTransform: "none",
                    px: 3,
                  }}
                >
                  {formData.relationship_id ? "Update" : "Save"}
                </Button>
                <Button
                  variant="contained"
                  startIcon={<Cancel />}
                  onClick={handleCancel}
                  disabled={loading}npm start
                  sx={{
                    bgcolor: "#616161",
                    "&:hover": { bgcolor: "#424242" },
                    textTransform: "none",
                    px: 3,
                  }}
                >
                  Cancel
                </Button>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Table Section */}
      <Card sx={{ boxShadow: 1 }}>
        <CardContent sx={{ p: 3 }}>
          {/* Controls */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography variant="body2">Show</Typography>
              <Select
                size="small"
                value={entriesPerPage}
                onChange={(e) => setEntriesPerPage(e.target.value)}
                sx={{ minWidth: 80 }}
              >
                <MenuItem value={10}>10</MenuItem>
                <MenuItem value={25}>25</MenuItem>
                <MenuItem value={50}>50</MenuItem>
                <MenuItem value={100}>100</MenuItem>
              </Select>
              <Typography variant="body2">entries</Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography variant="body2">Search:</Typography>
              <TextField
                size="small"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{ minWidth: 200 }}
              />
            </Box>
          </Box>

          {/* Loading */}
          {loading && (
            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
              <CircularProgress />
            </Box>
          )}

          {/* Table */}
          {!loading && (
            <TableContainer
              component={Paper}
              sx={{ boxShadow: "none", border: "1px solid #e0e0e0" }}
            >
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell
                      sx={{
                        fontWeight: 600,
                        bgcolor: "#f5f5f5",
                        borderBottom: "2px solid #e0e0e0",
                      }}
                    >
                      Relationship Name
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={{
                        fontWeight: 600,
                        bgcolor: "#f5f5f5",
                        borderBottom: "2px solid #e0e0e0",
                      }}
                    >
                      Edit
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={{
                        fontWeight: 600,
                        bgcolor: "#f5f5f5",
                        borderBottom: "2px solid #e0e0e0",
                      }}
                    >
                      Delete
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredRelationships
                    .slice(0, entriesPerPage)
                    .map((relationship) => (
                      <TableRow key={relationship.relationship_id} hover>
                        <TableCell>{relationship.relationship_name}</TableCell>
                        <TableCell align="center">
                          <IconButton
                            size="small"
                            onClick={() => handleEdit(relationship)}
                            disabled={loading}
                            sx={{
                              bgcolor: "#FFA726",
                              color: "white",
                              "&:hover": { bgcolor: "#FB8C00" },
                              width: 32,
                              height: 32,
                            }}
                          >
                            <Edit fontSize="small" />
                          </IconButton>
                        </TableCell>
                        <TableCell align="center">
                          <IconButton
                            size="small"
                            onClick={() =>
                              handleDelete(relationship.relationship_id)
                            }
                            disabled={loading}
                            sx={{
                              bgcolor: "#EF5350",
                              color: "white",
                              "&:hover": { bgcolor: "#E53935" },
                              width: 32,
                              height: 32,
                            }}
                          >
                            <Delete fontSize="small" />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  {filteredRelationships.length === 0 && !loading && (
                    <TableRow>
                      <TableCell colSpan={3} align="center">
                        No relationships found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          {/* Footer Info */}
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Showing 1 to {Math.min(entriesPerPage, filteredRelationships.length)} of{" "}
              {filteredRelationships.length} entries
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
