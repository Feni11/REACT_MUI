import React, { useState } from "react";
import {
  Box,
  TextField,
  Typography,
  Stack,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

const Complaint_form = () => {
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("");
  const [imageName, setImageName] = useState("");

  const handleFileChange = (event) => {
    if (event.target.files.length > 0) {
      setImageName(event.target.files[0].name);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        backgroundColor: "#f0f2f5",
        padding: { xs: "20px", sm: "30px" },
      }}
    >
      {/* Logo Section */}
      <Box sx={{ mb: 2 }}>
        <img
          src="logo.png"
          alt="Logo"
          style={{
            width: "100%",
            height: "250px",
            display: "block",
            margin: "-90px auto -80px auto",
          }}
        />
      </Box>

      <Box
        component="form"
        sx={{
          width: { xs: "100%", sm: "70%", md: "45%", lg: "50%" },
          maxWidth: "500px",
          backgroundColor: "#f0f2f5",
          border: "1px solid #ccc",
          borderRadius: "15px",
          boxShadow: 4,
          padding: "30px 0",
        }}
      >
        <Typography
          variant="h4"
          sx={{
            textAlign: "center",
            mb: 3,
            color: "#013a60ff",
            fontSize: { xs: "22px", sm: "26px" },
            fontWeight: "bold",
          }}
        >
          Register Complaint
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Stack spacing={2} sx={{ width: "85%" }}>
            
            {/* 1. Name */}
            <TextField
              label="Full Name"
              variant="outlined"
              size="small"
              fullWidth
              sx={textFieldStyles}
            />

            {/* 2. Date & Time Separated */}
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField
                label="Date"
                type="date"
                variant="outlined"
                size="small"
                fullWidth
                InputLabelProps={{ shrink: true }}
                sx={textFieldStyles}
              />
              <TextField
                label="Time"
                type="time"
                variant="outlined"
                size="small"
                fullWidth
                InputLabelProps={{ shrink: true }}
                sx={textFieldStyles}
              />
            </Stack>

            {/* 3. Complaint Category */}
            <FormControl fullWidth size="small" sx={textFieldStyles}>
              <InputLabel id="category-label">Complaint Category</InputLabel>
              <Select
                labelId="category-label"
                value={category}
                label="Complaint Category"
                onChange={(e) => setCategory(e.target.value)}
                sx={{ textAlign: "left" }} 
              >
                <MenuItem value="Road Repair">Road Repair</MenuItem>
                <MenuItem value="Water Leakage">Water Leakage</MenuItem>
                <MenuItem value="New Water Connection">New Water Connection</MenuItem>
                <MenuItem value="Garbage Collection">Garbage Collection</MenuItem>
                <MenuItem value="Street Light Repair">Street Light Repair</MenuItem>
              </Select>
            </FormControl>

            {/* 4. Complaint Description */}
            <TextField
              label="Complaint Description"
              variant="outlined"
              size="small"
              multiline
              rows={3}
              fullWidth
              sx={textFieldStyles}
            />

            {/* 5. Landmark / Address */}
            <TextField
              label="Landmark / Address"
              variant="outlined"
              size="small"
              fullWidth
              sx={textFieldStyles}
            />

            {/* 6. Upload Image */}
            <Button
              component="label"
              variant="outlined"
              startIcon={<CloudUploadIcon />}
              sx={{
                borderColor: "#013a60ff",
                color: "#013a60ff",
                textTransform: "none",
                fontWeight: "bold",
              }}
            >
              Upload Image
              <input type="file" hidden onChange={handleFileChange} accept="image/*" />
            </Button>
            {imageName && (
              <FormHelperText sx={{ color: "#225272ff", fontSize: "12px", textAlign: "center", fontWeight: "500", padding: "0", margin: "0" }}>
                Selected: {imageName}
              </FormHelperText>
            )}

            {/* 7. Priority */}
            <FormControl fullWidth size="small" sx={textFieldStyles}>
              <InputLabel id="priority-label">Priority</InputLabel>
              <Select
                labelId="priority-label"
                value={priority}
                label="Priority"
                onChange={(e) => setPriority(e.target.value)}
                sx={{ textAlign: "left" }} 
              >
                <MenuItem value="Low">Low</MenuItem>
                <MenuItem value="Medium">Medium</MenuItem>
                <MenuItem value="High">High</MenuItem>
              </Select>
            </FormControl>

            {/* Submit Button */}
            <Button
              variant="contained"
              fullWidth
              sx={{
                backgroundColor: "#013a60ff",
                py: 1.2,
                fontSize: "16px",
                borderRadius: "8px",
                "&:hover": { backgroundColor: "#012a4a" },
              }}
            >
              Submit Complaint
            </Button>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};

// Styles (Matching your Theme)
const textFieldStyles = {
  "& .MuiOutlinedInput-root": {
    "& fieldset": { borderColor: "#013a60ff" },
    "&:hover fieldset": { borderColor: "#013a60ff" },
    "&.Mui-focused fieldset": { borderColor: "#013a60ff" },
  },
  "& .MuiInputLabel-root": { color: "#013a60ff" },
  "& .MuiInputLabel-root.Mui-focused": { color: "#013a60ff" },
};

export default Complaint_form;