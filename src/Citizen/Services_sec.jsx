import React from "react";
import Container from "@mui/material/Container";
import { styled } from "@mui/material/styles";
import { Box, Typography, Paper } from "@mui/material";
import Grid from "@mui/material/Grid";
import { createTheme, ThemeProvider } from "@mui/material/styles";
//ICONS
import PolicyIcon from "@mui/icons-material/Policy";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import SchoolIcon from "@mui/icons-material/School";
import EmojiTransportationIcon from "@mui/icons-material/EmojiTransportation";
import LandslideIcon from "@mui/icons-material/Landslide";
import ForestIcon from "@mui/icons-material/Forest";
import PetsIcon from "@mui/icons-material/Pets";
import GraphicEqIcon from "@mui/icons-material/GraphicEq";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "left",
  display: "flex",
  alignItems: "center",
  justifyContent: "left",
  ...theme.applyStyles("dark", {
    backgroundColor: "#1A2027",
  }),
}));

const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      m330: 330, // New custom breakpoint
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
});

const Services_sec = () => {
  const iconSize = 35;
  const iconColor = "#0047AB";

  const service = [
    {
      icon: <PolicyIcon sx={{ fontSize: iconSize, color: iconColor }} />,
      title: "Public Safety",
    },
    {
      icon: (
        <MedicalServicesIcon sx={{ fontSize: iconSize, color: iconColor }} />
      ),
      title: "Emergency Medical Help",
    },
    {
      icon: (
        <LocalFireDepartmentIcon
          sx={{ fontSize: iconSize, color: iconColor }}
        />
      ),
      title: "Fire Safety",
    },
    {
      icon: <SchoolIcon sx={{ fontSize: iconSize, color: iconColor }} />,
      title: "Education Institutes",
    },
    {
      icon: (
        <EmojiTransportationIcon
          sx={{ fontSize: iconSize, color: iconColor }}
        />
      ),
      title: "Public Transport",
    },
    {
      icon: <LandslideIcon sx={{ fontSize: iconSize, color: iconColor }} />,
      title: "Disaster Alerts",
    },
    {
      icon: <ForestIcon sx={{ fontSize: iconSize, color: iconColor }} />,
      title: "Tree Plantation",
    },
    {
      icon: <PetsIcon sx={{ fontSize: iconSize, color: iconColor }} />,
      title: "Stray Animal Management",
    },
    {
      icon: <GraphicEqIcon sx={{ fontSize: iconSize, color: iconColor }} />,
      title: "Noise Control",
    },
  ];
  return (
    <>
      <ThemeProvider theme={theme}>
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
                Services
              </Typography>
            </Box>

            <Box sx={{ width: "100%" }}>
              <Grid
                container
                rowSpacing={1}
                columnSpacing={{ xs: 1, sm: 2, md: 3 }}
              >
                {service.map((item, index) => (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                    <Item
                      elevation={3}
                      sx={{ borderRadius: 2, height: "80px" }}
                    >
                      {/* Icon display */}
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "left",
                          ml: 2,
                        }}
                      >
                        {item.icon}
                      </Box>

                      {/* Title display */}
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: "bold",
                          color: "#013a60ff",
                          fontFamily: "Arial, Helvetica, sans-serif",
                          fontSize: { md: "18px", m330: "17px", xs: "16px" },
                          ml: 2,
                        }}
                      >
                        {item.title}
                      </Typography>
                    </Item>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Box>
        </Container>
      </ThemeProvider>
    </>
  );
};

export default Services_sec;
