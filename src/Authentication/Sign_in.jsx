import React from "react";
import FormControlLabel from "@mui/material/FormControlLabel";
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
  Button,
  Link,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

const Sign_in = () => {
  const [showPassword, setShowPassword] = React.useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (event) => {
    event.preventDefault();
  };

  const [password, setPassword] = React.useState("");

  return (
    <>
      <Box
        className="main"
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          paddingTop: "4%",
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
              display: "block",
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
            height: "auto",
            border: "1px solid #ccc",
            borderRadius: "15px",
            boxShadow: 4,
            padding: "3% 0",
          }}
        >
          <Typography
            variant="h4"
            gutterBottom
            sx={{
              width: "100%",
              textAlign: "center",
              paddingBottom: "8%",
              color: "#013a60ff",
              fontSize: { xs: "22px", sm: "25px" },
            }}
          >
            Sign In
          </Typography>

          <Box
            sx={{ width: "100%", display: "flex", justifyContent: "center" }}
          >
            <Stack spacing={2} sx={{ width: "80%" }}>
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
                    fontSize: "15px", // Label na text nana karva mate (Default 16px hoy che)
                    color: "#013a60ff", // Normal state ma grey color
                    "&.Mui-focused": {
                      color: "#013a60ff", // Click karya pachi no color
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

              <Box
                sx={{ display: "flex", justifyContent: "flex-end", mt: 0.5 }}
              >
                <Link
                  href="#"
                  underline="hover"
                  sx={{
                    fontSize: "13px",
                    color: "#013a60ff",
                    fontWeight: "500",
                  }}
                >
                  Forgot Password?
                </Link>
              </Box>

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
                <Link
                  sx={{
                    paddingLeft: "3px",
                    fontSize: { xs: "13px", sm: "16px" },
                  }}
                >
                  Sign up
                </Link>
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

export default Sign_in;
