import React from "react";
import Container from "@mui/material/Container";
import { Box, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";

const AboutUs_sec = () => {
  return (
    <>
      <Container maxWidth="xl">
        <Box sx={{ width: "100%" }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              mb: 4,
            }}
          >
            <Typography
              variant="h4"
              sx={{
                fontWeight: "bold",
                color: "#013a60ff",
                mt: 5,
                fontSize: { sm: "35px", xs: "30px" },
                fontFamily: "Arial, Helvetica, sans-serif",
                "&::after": {
                  content: '""',
                  display: "block",
                  width: "110%",
                  height: "3px",
                  backgroundColor: "#013a60ff",
                  mt: 0.7,
                },
              }}
            >
              About Us
            </Typography>
          </Box>
          <Box>
            <Grid
              container
              spacing={1}
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Grid size={{ xs: 12, sm: 12, md: 6 }}>
                <Typography
                  variant="body1"
                  sx={{
                    textAlign: "justify",
                    lineHeight: 1.8,
                    fontSize: {
                      xl: "18px",
                      lg: "18px",
                      md: "16px",
                      sm: "16px",
                      xs: "14px",
                    },
                    pr: { sm: 3, xs: 0 },
                    color: "#013a60ff",
                    fontFamily: "'Georgia', serif",
                  }}
                >
                  CitySolve is a smart complaint management system that connects
                  citizens with local authorities to report and resolve civic
                  issues efficiently. Users can submit complaints related to
                  roads, water supply, garbage, street lights, and public
                  services. With transparent tracking and timely updates,
                  CitySolve improves accountability, speeds up
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, sm: 12, md: 6 }}>
                <Box
                  component="img"
                  src="aboutUs3.png"
                  sx={{
                    width: "100%",
                    height: { sm: "400px", xs: "300px" },
                    borderRadius: 4,
                  }}
                ></Box>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Container>
    </>
  );
};

export default AboutUs_sec;
