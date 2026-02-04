import React from "react";
import Alert from "@mui/material/Alert";
import CheckIcon from "@mui/icons-material/Check";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import Checkbox from "@mui/material/Checkbox";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import Favorite from "@mui/icons-material/Favorite";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import Box from "@mui/material/Box";
import Fab from "@mui/material/Fab";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import FavoriteIcon from "@mui/icons-material/Favorite";
import NavigationIcon from "@mui/icons-material/Navigation";
// import * as React from "react";
import Rating from "@mui/material/Rating";
import Typography from "@mui/material/Typography";
import Slider from "@mui/material/Slider";
import Badge from '@mui/material/Badge';
import MailIcon from '@mui/icons-material/Mail';

const Compalaint = [
  { label: "Road Repair" },
  { label: "New Water Connection" },
  { label: "Water Leakage" },
  { label: "street light repair" },
  { label: "garbage collaction" },
];

const label = { slotProps: { input: { "aria-label": "Checkbox demo" } } };

const Mui_components = () => {
  return (
    <>
      {/* AutoComplete */}

      {/* <Autocomplete
        disablePortal
        options={Compalaint}
        variant="outlined"
        sx={{
          width: 300,
          margin: "30px",
          backgroundColor: "lightyellow",
          color: "darkblue",
        }}
        renderInput={(params) => <TextField {...params} label="Complaint" />}
      /> */}

      {/* Button  */}
      {/* <Stack spacing={4} direction="row">
        <Button>Primary</Button>
        <Button variant="text">Text</Button>
        <Button variant="contained">Contained</Button>
        <Button variant="outlined">Outlined</Button>
        <Button disabled>Disabled</Button>
        <Button href="#text-buttons">Link</Button>
        <Button variant="contained" disabled> contained But Disabled</Button>
      </Stack> */}

      {/* Button Group */}
      {/* <Stack>
        <ButtonGroup variant="text" aria-label="Basic button group" size="small">
          <Button>One</Button>
          <Button>Two</Button>
          <Button>Three</Button>
        </ButtonGroup>
        <ButtonGroup variant="outlined" aria-label="Basic button group">
          <Button>One</Button>
          <Button>Two</Button>
          <Button>Three</Button>
        </ButtonGroup>
        <ButtonGroup variant="contained" aria-label="Basic button group" size="large">
          <Button>One</Button>
          <Button>Two</Button>
          <Button>Three</Button>
        </ButtonGroup>
      </Stack> */}

      {/* Checkbox */}
      {/* <Checkbox {...label} defaultChecked />
      <Checkbox {...label} />
      <Checkbox {...label} disabled />
      <Checkbox {...label} disabled checked /> */}

      {/* <Checkbox {...label} icon={<FavoriteBorder />} checkedIcon={<Favorite />} color="secondary"/>
      <Checkbox
        {...label}
        icon={<BookmarkBorderIcon />}
        checkedIcon={<BookmarkIcon />}
        color="secondary"
      /> */}

      {/* Floating Action Button */}
      {/* <Box sx={{ "& > :not(style)": { m: 1 } }}>
        <Fab color="primary" aria-label="add">
          <AddIcon />
        </Fab>
        <Fab color="secondary" aria-label="edit">
          <EditIcon />
        </Fab>
        <Fab variant="extended">
          <NavigationIcon sx={{ mr: 1 }} />
          Navigate
        </Fab>
        <Fab disabled aria-label="like">
          <FavoriteIcon />
        </Fab>
      </Box> */}

      {/* <Box sx={{ "& > :not(style)": { m: 1 } }}>
        <Fab size="small" color="secondary" aria-label="add">
          <AddIcon />
        </Fab>
        <Fab size="medium" color="secondary" aria-label="add">
          <AddIcon />
        </Fab>
        <Fab color="secondary" aria-label="add">
          <AddIcon />
        </Fab>
      </Box> */}

      {/* <Box sx={{ width: 300 }}>
        <Slider
          size="small"
          defaultValue={70}
          aria-label="Small"
          valueLabelDisplay="auto"
        />
        <Slider
          defaultValue={50}
          aria-label="Default"
          valueLabelDisplay="auto"
        />
      </Box> */}

      <Badge badgeContent={4} color="primary">
        <MailIcon color="action" />
      </Badge>

      {/* alert */}
      {/* <Alert
        icon={<CheckIcon fontSize="inherit" />}
        severity="success"
        variant="outlined"
        sx={{
          fontSize: "16px",
          marginBottom: "20px",
          width: "50%",
          display: "flex",
          justifyContent: "center",
        }}
      >
        Here is a gentle confirmation that your action was successful.
      </Alert> */}
    </>
  );
};

export default Mui_components;
