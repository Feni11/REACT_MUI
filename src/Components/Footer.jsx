import React from "react";
import Container from "@mui/material/Container";
import { Box, Typography, Stack } from "@mui/material";
import Grid from "@mui/material/Grid";
import MapsHomeWorkIcon from "@mui/icons-material/MapsHomeWork";
import PhoneInTalkIcon from "@mui/icons-material/PhoneInTalk";
import EmailIcon from "@mui/icons-material/Mail";

const Footer = () => {
  return (
    <>
      <Box
        sx={{
          // minHeight: "300px",
          // width: "100%",
          // backgroundImage: 'url("/footer1.jpg")',
          // backgroundSize: "cover",
          // backgroundRepeat: "no-repeat",
          mt: 10,
          backgroundColor: "#f0f7ff"  //f0f7ff
        }}
      >
        <Container maxWidth="xl">
          <Box sx={{ py: 5 }}>
            <Grid container spacing={30}>
              <Grid item xs={12} sm={6} md={4}>
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1.5}
                  sx={{ mb: 4 }}
                >
                  <Box />
                  <Typography
                    variant="h5"
                    fontWeight="bold"
                    sx={{ color: "#013a60ff" }}
                  >
                    Contact Info
                  </Typography>
                </Stack>

                {/* 2. Contact Items List */}
                <Stack spacing={5}>
                  {/* Visit Office */}
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <MapsHomeWorkIcon
                      sx={{ fontSize: "42px", color: "#0047AB" }}
                    />
                    <Box>
                      <Typography
                        variant="h6"
                        sx={{
                          lineHeight: 1.2,
                          textAlign: "left",
                          fontSize: "18px",
                          color: "#013a60ff",
                          fontFamily: "'Georgia', serif",
                        }}
                      >
                        Visit The Office
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          color: "#013a60ff",
                          fontSize: "15px",
                          textAlign: "left",
                        }}
                      >
                        Sector-10, Gandhinagar, GJ.
                      </Typography>
                    </Box>
                  </Stack>

                  {/* Phone */}
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <PhoneInTalkIcon
                      sx={{ fontSize: "42px", color: "#0047AB" }}
                    />
                    <Box>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          lineHeight: 1.2,
                          textAlign: "left",
                          fontSize: "18px",
                          color: "#013a60ff",
                          fontFamily: "'Georgia', serif",
                        }}
                      >
                        Phone
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "#013a60ff",
                          fontSize: "14px",
                        }}
                      >
                        +91 79 2323 2611
                      </Typography>
                    </Box>
                  </Stack>

                  {/* Email */}
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <EmailIcon sx={{ fontSize: "42px", color: "#0047AB" }} />
                    <Box>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          lineHeight: 1.2,
                          textAlign: "left",
                          fontSize: "18px",
                          color: "#013a60ff",
                          fontFamily: "'Georgia', serif",
                        }}
                      >
                        Email
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "#013a60ff",
                          fontSize: "15px",
                        }}
                      >
                        support-gujarat@gov.in
                      </Typography>
                    </Box>
                  </Stack>
                </Stack>
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <Stack
                  direction="row"
                  alignItems="center"
                  // spacing={1.5}
                  sx={{ mb: 3 }}
                >
                  {/* phone number heading */}
                  <Box />
                  <Typography
                    variant="h5"
                    fontWeight="bold"
                    sx={{ color: "#013a60ff" }}
                  >
                    Phone Numbers
                  </Typography>
                </Stack>

                <Stack spacing={4}>
                  {/* State number */}
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Box>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          lineHeight: 1.2,
                          textAlign: "left",
                          fontSize: "19px",
                          color: "#013a60ff",
                          fontFamily: "'Georgia', serif",
                          mb: 1,
                        }}
                      >
                        State Clerk
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "#013a60ff",
                          fontSize: "14px",
                          textAlign: "left",
                        }}
                      >
                        7927561970
                      </Typography>
                    </Box>
                  </Stack>

                  {/* Police number */}
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Box>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          lineHeight: 1.2,
                          textAlign: "left",
                          fontSize: "19px",
                          color: "#013a60ff",
                          fontFamily: "'Georgia', serif",
                          mb: 1,
                        }}
                      >
                        State Police
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "#013a60ff",
                          fontSize: "14px",
                          textAlign: "left",
                        }}
                      >
                        100
                      </Typography>
                    </Box>
                  </Stack>

                  {/* fire number */}
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Box>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          lineHeight: 1.2,
                          textAlign: "left",
                          fontSize: "19px",
                          color: "#013a60ff",
                          fontFamily: "'Georgia', serif",
                          mb: 1,
                        }}
                      >
                        Fire Department
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "#013a60ff",
                          fontSize: "14px",
                          textAlign: "left",
                        }}
                      >
                        101
                      </Typography>
                    </Box>
                  </Stack>
                </Stack>
              </Grid>

              {/* Part-3 */}
              <Grid item xs={12} sm={6} md={4}>
                <Stack
                  direction="row"
                  alignItems="center"
                  // spacing={1.5}
                  sx={{ mb: 3 }}
                >
                  {/* phonr number heading */}
                  <Box />
                  <Typography
                    variant="h5"
                    fontWeight="bold"
                    sx={{ color: "#013a60ff" }}
                  >
                    Quick Links
                  </Typography>
                </Stack>

                <Stack spacing={4}>
                  {/* State number */}
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Box>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          lineHeight: 1.2,
                          textAlign: "left",
                          fontSize: "18px",
                          color: "#013a60ff",
                          fontFamily: "'Georgia', serif",
                          mb: 4,
                        }}
                      >
                        Complaint
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          lineHeight: 1.2,
                          textAlign: "left",
                          fontSize: "18px",
                          color: "#013a60ff",
                          fontFamily: "'Georgia', serif",
                          mb: 4,
                        }}
                      >
                        Services
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          lineHeight: 1.2,
                          textAlign: "left",
                          fontSize: "18px",
                          color: "#013a60ff",
                          fontFamily: "'Georgia', serif",
                          mb: 4,
                        }}
                      >
                        About Us
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          lineHeight: 1.2,
                          textAlign: "left",
                          fontSize: "18px",
                          color: "#013a60ff",
                          fontFamily: "'Georgia', serif",
                          mb: 1,
                        }}
                      >
                        Contact Us
                      </Typography>
                    </Box>
                  </Stack>
                </Stack>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default Footer;
