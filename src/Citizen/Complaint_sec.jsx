import React from "react";
import Container from "@mui/material/Container";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import AddRoadIcon from "@mui/icons-material/AddRoad";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";

// const Item = styled(Paper)(({ theme }) => ({
//   backgroundColor: "pink",
//   ...theme.typography.body2,
//   padding: theme.spacing(2),
//   textAlign: "center",
//   color: (theme.vars ?? theme).palette.text.secondary,
//   ...theme.applyStyles("dark", {
//     backgroundColor: "#1A2027",
//   }),
// }));

const Complaint_sec = () => {
  const iconSize = 50;
  const iconColor = "#0047AB";
  const complaints = [
    {
      icon: <AddRoadIcon sx={{ fontSize: iconSize, color: iconColor }} />,
      title: "Road",
      desc: "Report broken roads and potholes online to help our team build a safer city for everyone.",
    },
    {
      icon: <LightbulbIcon sx={{ fontSize: iconSize, color: iconColor }} />,
      title: "Street Light",
      desc: "Report non-functional street lights to brighten dark and ensure safety for all citizens tonight.",
    },
    {
      icon: <WaterDropIcon sx={{ fontSize: iconSize, color: iconColor }} />,
      title: "Water",
      desc: "Apply for new connections or report water leakages to ensure efficient supply and prevent wastage.",
    },
    {
      icon: <DeleteSweepIcon sx={{ fontSize: iconSize, color: iconColor }} />,
      title: "Garbage",
      desc: "Schedule doorstep waste pickup or report overflowing trash bins to maintain a clean and environment.",
    },
  ];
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
                fontSize: {sm :"35px", xs: "30px"},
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
              Complaint
            </Typography>
          </Box>

          <Grid container spacing={2}>
            {complaints.map((item, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                <Paper
                  elevation={0}
                  sx={{
                    p: {
                      lg: 3.5,
                      md: 3,
                      sm: 3,
                      xs: 3,
                    },
                    // mb: 3,
                    height: { lg: "220px", md: "220px", sm: "190px" },
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    borderRadius: "0px",
                    boxShadow: "0px 10px 30px rgba(0,0,0,0.12)",
                    backgroundColor: "#fff",
                    // borderLeft: "6px solid #1976d2", // આ બ્લુ પટ્ટી જે ફોટામાં છે
                  }}
                >
                  {/* icon */}
                  <Box sx={{ mb: 1 }}>{item.icon}</Box>

                  {/* Title */}
                  <Typography
                    variant="h5"
                    sx={{
                      textAlign: "left",
                      fontWeight: "bold",
                      color: "#013a60ff",
                      mb: 2,
                      fontFamily: "Arial, Helvetica, sans-serif",
                      fontSize: { lg: "24px", md: "23px", sm: "22px" },
                    }}
                  >
                    {item.title}
                  </Typography>

                  {/* Description */}
                  <Typography
                    variant="p"
                    sx={{
                      textAlign: "left",
                      color: "#013a60ff",
                      lineHeight: 1.7,
                      fontFamily: "'Georgia', serif",
                      fontSize: {
                        xl: "16px", //1536 to up
                        lg: "16px", //1200 to 1535
                        md: "15px", //900 to 1199
                        sm: "15px",
                      },
                    }}
                  >
                    {item.desc}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </>
  );
};

export default Complaint_sec;
