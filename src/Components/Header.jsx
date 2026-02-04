import * as React from "react";
import MenuIcon from "@mui/icons-material/Menu";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Menu,
  MenuItem,
  IconButton,
  Button,
} from "@mui/material";
import Container from "@mui/material/Container";

const pages = ["Home", "Complaint", "About Us", "Services", "Contact Us"];

function Header() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);

  const handleOpenNavMenu = (event) => setAnchorElNav(event.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);

  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: "white",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar
          disableGutters
          sx={{
            display: "flex",
            justifyContent: "space-between",
            height: "90px",
            px: { xs: 2, md: 1 },
          }}
        >
          {/* -------------------------- LOGO SECTION ---------------------- */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexBasis: "250px",
              justifyContent: "flex-start",
              height: "80px",
              overflow: "hidden",
            }}
           >
            {/* ------------------------ Mobile menu  ------------------------ */}
            <Box sx={{ display: { xs: "flex", md: "none" }, mr: 1 }}>
              <IconButton
                size="large"
                onClick={handleOpenNavMenu}
                sx={{ color: "black" }}
                aria-label="open navigation menu"
                aria-controls="menu-appbar"
                aria-haspopup="true"
              >
                <MenuIcon />
              </IconButton>
              {/* HIGHLIGHT: Menu is now correctly linked to the anchorElNav state */}
              <Menu
                id="menu-appbar"
                anchorEl={anchorElNav}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "left",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "left",
                }}
                // HIGHLIGHT: Using Boolean() ensures strict open/close logic
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                sx={{
                  display: { xs: "block", md: "none" },
                  // HIGHLIGHT: Higher Z-index to prevent AppBar interference
                  zIndex: 1500,
                }}
              >
                {pages.map((page) => (
                  <MenuItem key={page} onClick={handleCloseNavMenu}>
                    <Typography
                      textAlign="center"
                      sx={{ fontFamily: "'Georgia', serif"  }}
                    >
                      {page}
                    </Typography>
                  </MenuItem>
                ))}
                {/* HIGHLIGHT: Sign Up added inside Menu for screens < 600px */}
                <MenuItem
                  onClick={handleCloseNavMenu}
                  sx={{
                    display: { xs: "flex", sm: "none" },
                    justifyContent: "center",
                  }}
                >
                  <Button
                    variant="contained"
                    fullWidth
                    sx={{
                      backgroundColor: "#013a60ff",
                      fontFamily: "'Georgia', serif",
                      textTransform: "none",
                    }}
                  >
                    Sign Up
                  </Button>
                </MenuItem>
              </Menu>
            </Box>

            <img
              src="logo.png"
              alt="CitySolve Logo"
              style={{
                height: "250px",
                width: "auto",
                objectFit: "contain",
                marginLeft: "-37.5px",
                display: "block",
                pointerEvents: "none", //Ensures the image doesnt block clicks
                filter: "drop-shadow(0px 2px 2px rgba(0,0,0,0.05))",
              }}
            />
          </Box>

          {/* ------------------------- CENTER: NAVIGATION (Desktop) ---------------------- */}
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", md: "flex" },
              justifyContent: "center",
              gap: { md: 0.5, lg: 1 },
              ml: "50px",
              whiteSpace: "nowrap",
            }}
          >
            {pages.map((page) => (
              <Button
                key={page}
                onClick={handleCloseNavMenu}
                sx={{
                  color: "#013a60ff",
                  textTransform: "capitalize",
                  fontFamily: "'Georgia', serif",
                  fontWeight: 500,
                  fontSize: { md: "16px", lg: "17px", xl: "17px" },
                  px: { md: 1, lg: 2 },
                  "&:hover": {
                    color: "#013a60ff",
                    backgroundColor: "transparent",
                  },
                }}
              >
                {page}
              </Button>
            ))}
          </Box>

          {/* ------------------------------ Mobile Menu logic --------------------------- */}
          {/* <Menu
            anchorEl={anchorElNav}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "left",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "left",
            }}
            keepMounted
            open={Boolean(anchorElNav)}
            onClose={handleCloseNavMenu}
            sx={{ display: { xs: "block", md: "none" }, zIndex: 1300 }}
          >
            {pages.map((page) => (
              <MenuItem key={page} onClick={handleCloseNavMenu}>
                <Typography sx={{ fontFamily: "'Montserrat', sans-serif" }}>
                  {page}
                </Typography>
              </MenuItem>
            ))}
          </Menu> */}

          {/* -------------------------------- ACTION BUTTON -------------------------- */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              flexBasis: { xs: "auto", md: "280px" },
            }}
          >
            <Button
              variant="contained"
              sx={{
                fontFamily: "'Georgia', serif", 
                backgroundColor: "#0047AB",
                textTransform: "none",
                borderRadius: "6px",
                fontWeight: 600,
                fontSize: "15px",
                px: 3,
                display: { xs: "none", sm: "block" },
                boxShadow: "none",
                "&:hover": { backgroundColor: "#012a4a", boxShadow: "none" },
              }}
            >
              Sign Up
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header;
