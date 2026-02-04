import React from "react";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormLabel from "@mui/material/FormLabel";
import {
  Box,
  TextField,
  Typography,
  Stack,
  IconButton,
  OutlinedInput,
  InputLabel,
  InputAdornment,
  FormControl,
  FormHelperText,
  Checkbox,
  Button,
  Link,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

const Sign_up = () => {
  const [showPassword, setShowPassword] = React.useState(false);
  const [showResetPassword, setShowResetPassword] = React.useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleClickShowResetPassword = () =>
    setShowResetPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (event) => {
    event.preventDefault();
  };

  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");

  // Password match nathi e check karva mate
  const isError = confirmPassword !== "" && password !== confirmPassword;

  return (
    <>
      <Box
        className="main"
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          paddingTop: "0%",
          flexDirection: "column",
          alignItems: "center",
          minHeight: "100vh",
          padding: { xs: "15px", sm: "0px" },
          backgroundColor: "#f0f2f5",
        }}
      >
      <Box>
        <img
          src="logo.png"
          alt=""
          style={{
            width: "100%",
            height: "250px",
            margin: "-90px auto -80px auto",
            display: "block"
          }}
        />
        </Box>

        <Box
          component="form"
          sx={{
            m: 1,
            width: {
              xs: "90%", // મોબાઈલ માટે 100%
              sm: "50%", // ટેબ્લેટ માટે
              md: "30%", // નાનું લેપટોપ
              lg: "30%", // નાનું લેપટોપ
            },
            maxWidth: "450px",
            height: "auto",
            border: "1px solid #ccc",
            borderRadius: "15px",
            boxShadow: 4,
            padding: "2% 0 1% 0",
            margin: "0",
          }}
        >
          <Typography
            variant="h4"
            gutterBottom
            sx={{
              width: "100%",
              textAlign: "center",
              paddingBottom: "2%",
              color: "#013a60ff",
              fontSize: { xs: "22px", sm: "25px" },
            }}
          >
            Sign Up
          </Typography>

          <Box
            sx={{ width: "100%", display: "flex", justifyContent: "center" }}
          >
            <Stack spacing={2} sx={{ width: "80%" }}>
              {/* Name */}
              <TextField
                id="outlined-basic"
                label="Name"
                variant="outlined"
                color="#013a60ff"
                size="small"
                sx={textFieldStyles}
                InputLabelProps={{
                  sx: {
                    fontSize: "15px",
                    color: "#013a60ff",
                    "&.Mui-focused": {
                      color: "#013a60ff",
                    },
                  },
                }}
              />

              {/* Email/ Phone no */}
              <TextField
                id="outlined-basic"
                label="Email"
                variant="outlined"
                size="small"
                color="#013a60ff"
                sx={textFieldStyles}
                InputLabelProps={{
                  sx: {
                    fontSize: "15px",
                    color: "#013a60ff", 
                    "&.Mui-focused": {
                      color: "#013a60ff", 
                    },
                  },
                }}
              />

              {/* Email/ Phone no */}
              <TextField
                id="outlined-basic"
                label="Phone no"
                variant="outlined"
                size="small"
                color="#013a60ff"
                sx={textFieldStyles}
                InputLabelProps={{
                  sx: {
                    fontSize: "15px", 
                    color: "#013a60ff", 
                    "&.Mui-focused": {
                      color: "#013a60ff", 
                    },
                  },
                }}
              />

              {/* Password */}
              <FormControl
                sx={formControlStyles}
                variant="outlined"
                color="#013a60ff"
                size="small"
                error={isError} 
              >
                <InputLabel
                  htmlFor="password-field"
                  sx={{ fontSize: "15px", color: "#013a60ff" }}
                >
                  Password
                </InputLabel>
                <OutlinedInput
                  id="password-field"
                  type={showPassword ? "text" : "password"}
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label={
                          showPassword
                            ? "hide the password"
                            : "display the password"
                        }
                        onClick={handleClickShowPassword}
                        onMouseDown={handleMouseDownPassword}
                        onMouseUp={handleMouseUpPassword}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  }
                  label="Password"
                />
              </FormControl>

              {/* Reset password */}
              <FormControl
                sx={formControlStyles}
                variant="outlined"
                color="#013a60ff"
                size="small"
                error={isError} 
              >
                <InputLabel
                  htmlFor="reset-password-field"
                  sx={{ fontSize: "15px", color: "#013a60ff" }}
                >
                  Reset Password
                </InputLabel>
                <OutlinedInput
                  id="reset-password-field"
                  type={showResetPassword ? "text" : "password"}
                  value={confirmPassword} 
                  onChange={(e) => setConfirmPassword(e.target.value)} 
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label={
                          showResetPassword
                            ? "hide the password"
                            : "display the password"
                        }
                        onClick={handleClickShowResetPassword}
                        onMouseDown={handleMouseDownPassword}
                        onMouseUp={handleMouseUpPassword}
                        edge="end"
                      >
                        {showResetPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  }
                  label="Reset Password"
                />
                {/* NEW: Error message display */}
                {isError && (
                  <FormHelperText sx={{ fontWeight: "bold", margin: 0 }}>
                    Passwords do not match
                  </FormHelperText>
                )}
              </FormControl>

              <FormControlLabel
                control={
                  <Checkbox
                    size="small"
                    sx={{
                      color: "#013a60ff",
                      "&.Mui-checked": { color: "#013a60ff" },
                      padding: "0 8px 0 0",
                    }}
                  />
                }
                label={
                  <Typography sx={{ fontSize: { xs: "12px", sm: "14px" }, color: "#013a60ff" }}>
                    I agree your Terms & Condition
                  </Typography>
                }
                sx={{ margin: "0", padding: "0" }}
              />

              <Stack spacing={2} direction="row">
                <Button
                  variant="contained"
                  sx={{ width: "100%", backgroundColor: "#013a60ff" }}
                >
                  Submit
                </Button>
              </Stack>

              <Typography
                variant="h4"
                gutterBottom
                sx={{
                  width: "100%",
                  textAlign: "center",
                  paddingBottom: "2%",
                  color: "#013a60ff",
                  fontSize: { xs: "13px", sm: "16px" },
                }}
              >
                Don't have an Account?
                <Link sx={{ paddingLeft: "3px", fontSize: { xs: "13px", sm: "16px" }, }}>Sign in</Link>
              </Typography>
            </Stack>
          </Box>
        </Box>
      </Box>
    </>
  );
};

const textFieldStyles = {
  "& .MuiOutlinedInput-root": {
    "& fieldset": { borderColor: "#013a60ff" },
    "&:hover fieldset": { borderColor: "#013a60ff" },
    "&.Mui-focused fieldset": { borderColor: "#013a60ff" },
  },
  "& .MuiInputLabel-root": { color: "#013a60ff" },
  "& .MuiInputLabel-root.Mui-focused": { color: "#013a60ff" },
};

const formControlStyles = {
  "& .MuiOutlinedInput-root": {
    "& fieldset": { borderColor: "#013a60ff" },
    "&:hover fieldset": { borderColor: "#013a60ff" },
    "&.Mui-focused fieldset": { borderColor: "#013a60ff" },
  },
};

export default Sign_up;
