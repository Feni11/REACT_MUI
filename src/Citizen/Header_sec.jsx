import React from "react";
import { Container, Box, Typography, Button } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";

const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      m361: 361, // New custom breakpoint
      m412: 412.98, // New custom breakpoint
      m484: 484, // New custom breakpoint
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
});

const Header_sec = () => {
  return (
    <>
      <ThemeProvider theme={theme}>
        <Box
          sx={{
            backgroundImage:
              'linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url("header_img.png")',
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "600px",
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
          }}
        >
          <Container maxWidth="xl">
            <Typography>
              <Typography
                sx={{
                  fontSize: {
                    xs: "26px", //0 --> 0 to 361 -> 26px
                    m361: "28px", //361 --> 361 to 411 -> 28px
                    m412: "34px", //412 --> 413 to 483 -> 34px
                    m484: "40px", //484 --> 484 to 599 -> 40px
                    sm: "46px", //600 --> 600 to 900 -> 46px
                    md: "48px", //900 --> 900 to 1200 -> 48px
                    lg: "48px", //1200 --> 1200 to 1536 -> 48px
                  },
                  color: "#e5e8e8ff",
                  fontWeight: "700",
                  fontFamily: "Arial, Helvetica, sans-serif",
                }}
              >
                Building a Smarter City
              </Typography>
              <Typography
                sx={{
                  fontSize: {
                    xs: "12px", //0
                    m361: "14px", // 361 to 411 -> 14px
                    m412: "16px", // 412 to 483 -> 16px
                    m484: "18px", // 484 to 599 -> 18px
                    sm: "20px", //600 to 900 -> 20px
                    md: "22px", //900 to 1200 -> 22px
                    lg: "22px", //1200 to 1536 -> 22px
                  },
                  color: "#e5e8e8ff",
                  fontFamily: "'Georgia', serif",
                }}
              >
                Bridging the gap between citizens and authorities.
                {/* Connecting citizens with city services */}
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  flexBasis: { xs: "auto", md: "280px" },
                }}
              >
                <Button
                  variant="contained"
                  sx={{
                    fontFamily: "'Georgia', serif",
                    backgroundColor: "white",
                    color: "#013a60ff",
                    textTransform: "none",
                    borderRadius: "6px",
                    fontWeight: 600,
                    fontSize: {
                      xs: "14px", // 0 to 360px
                      m361: "14px", // 361 to 411px
                      m412: "15px", // 412 to 483px
                      m484: "15px", // 484 to 599px
                      sm: "16px", // 600px to 900
                      md: "15px", // 900 to 1200
                      lg: "16px", // 1200 to up
                    },

                    px: { xs: 2, m412: 1, m484: 2, md: 3 },
                    py: { xs: 0.5, m412: 0.5, m484: 1 },
                    mt: { xs: 2, m484: 3 },

                    boxShadow: "none",
                    "&:hover": {
                      backgroundColor: "#013a60ff",
                      color: "white",
                      boxShadow: "none",
                    },
                  }}
                >
                  Get Started
                </Button>
              </Box>
            </Typography>
          </Container>
        </Box>
      </ThemeProvider>
    </>
  );
};

export default Header_sec;
