import React, { useState } from 'react';
import { 
  Box, Grid, Card, CardContent, Typography, Container, 
  Dialog, DialogTitle, DialogContent, TextField, Button, 
  DialogActions, MenuItem, IconButton 
} from '@mui/material';
import PhotoCamera from '@mui/icons-material/PhotoCamera';
import CloseIcon from '@mui/icons-material/Close'; // Aa missing hatu
import RoadIcon from '@mui/icons-material/AddRoad';
import LightIcon from '@mui/icons-material/Lightbulb';
import WaterIcon from '@mui/icons-material/WaterDrop';
import DeleteIcon from '@mui/icons-material/DeleteSweep';

const complaints = [
  { title: "Road Repair", icon: <RoadIcon sx={{ fontSize: 45, color: '#C5A059' }} />, desc: "Report broken roads and potholes online to help our team build a safer city for everyone." },
  { title: "Street Light Repair", icon: <LightIcon sx={{ fontSize: 45, color: '#C5A059' }} />, desc: "Report non-functional street lights to brighten our dark neighborhoods and ensure safety for all citizens tonight." },
  { title: "Water Leakage", icon: <WaterIcon sx={{ fontSize: 45, color: '#C5A059' }} />, desc: "Apply for new connections or report water leakages to ensure efficient supply and prevent precious wastage." },
  { title: "Garbage Collection", icon: <DeleteIcon sx={{ fontSize: 45, color: '#C5A059' }} />, desc: "Schedule doorstep waste pickup or report overflowing trash bins to maintain a clean and healthy environment." }
];

const Complain_Form = () => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    dateTime: new Date().toISOString().slice(0, 16),
    category: '',
    description: '',
    address: '',
    priority: 'Medium'
  });

  const handleClickOpen = (category) => {
    setFormData({ ...formData, category: category });
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleSubmit = () => {
    console.log("Form Submitted:", formData);
    alert("Complaint Submitted Successfully!");
    handleClose();
  };

  return (
    <Box sx={{ bgcolor: '#F4F7F9', py: 8 }}>
      <Container>
        <Typography variant="h4" align="center" sx={{ mb: 6, fontWeight: 'bold', color: '#1B264F' }}>
          Mega City Complaint Portal
        </Typography>

        {/* 1. Complaint Cards Grid */}
        <Grid container spacing={4}>
          {complaints.map((item, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card 
                onClick={() => handleClickOpen(item.title)}
                sx={{ 
                  height: '100%', textAlign: 'center', cursor: 'pointer', transition: '0.3s',
                  '&:hover': { transform: 'translateY(-10px)', boxShadow: 10 },
                  borderTop: '5px solid #C5A059'
                }}
              >
                <CardContent sx={{ pt: 4 }}>
                  <Box sx={{ mb: 2 }}>{item.icon}</Box>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1, color: '#1B264F' }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#555' }}>
                    {item.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* 2. Professional Modal Form */}
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
          <DialogTitle sx={{ bgcolor: '#1B264F', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>OFFICIAL COMPLAINT FORM</Typography>
            <IconButton onClick={handleClose} sx={{ color: 'white' }}><CloseIcon /></IconButton>
          </DialogTitle>

          <DialogContent sx={{ p: 4 }}>
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <TextField 
                  fullWidth label="Full Name" 
                  variant="outlined" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField 
                  fullWidth type="datetime-local" 
                  label="Date & Time" 
                  InputLabelProps={{ shrink: true }} 
                  value={formData.dateTime}
                  onChange={(e) => setFormData({...formData, dateTime: e.target.value})}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField 
                  select fullWidth label="Complaint Category" 
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                >
                  {['Road Repair', 'Water Leakage', 'Garbage Collection', 'Street Light Repair', 'New Water Connection'].map((opt) => (
                    <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField 
                  select fullWidth label="Priority" 
                  value={formData.priority}
                  onChange={(e) => setFormData({...formData, priority: e.target.value})}
                >
                  {['Low', 'Medium', 'High'].map((p) => <MenuItem key={p} value={p}>{p}</MenuItem>)}
                </TextField>
              </Grid>

              <Grid item xs={12}>
                <TextField 
                  fullWidth label="Landmark / Full Address" 
                  placeholder="Street name, Area, Landmark..." 
                  variant="outlined" 
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField 
                  fullWidth label="Complaint Description" 
                  multiline rows={4} 
                  variant="outlined" 
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </Grid>

              <Grid item xs={12}>
                <Box sx={{ border: '2px dashed #C5A059', p: 3, textAlign: 'center', borderRadius: 2, bgcolor: '#fff9f0' }}>
                  <Button component="label" startIcon={<PhotoCamera />} sx={{ color: '#1B264F', fontWeight: 'bold' }}>
                    Upload Photo Proof (Optional)
                    <input hidden accept="image/*" type="file" />
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </DialogContent>

          <DialogActions sx={{ p: 3, display: 'flex', justifyContent: 'flex-end', gap: 2, bgcolor: '#f5f5f5' }}>
            <Button onClick={handleClose} variant="outlined" sx={{ borderColor: '#1B264F', color: '#1B264F' }}>
              CANCEL
            </Button>
            <Button 
              variant="contained" 
              onClick={handleSubmit}
              sx={{ bgcolor: '#1B264F', '&:hover': { bgcolor: '#151d3d' }, px: 4, fontWeight: 'bold' }}
            >
              SUBMIT COMPLAINT
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default Complain_Form;