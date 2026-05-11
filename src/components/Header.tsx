"use client";

import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import WbShadeIcon from "@mui/icons-material/WbShade";

const Header = () => {
  return (
    <AppBar position="static" color="primary" elevation={0}>
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          py: 1.5,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <WbShadeIcon sx={{ color: "secondary.main" }} />
          <Typography variant="h6" component="h1" sx={{ fontWeight: 600 }}>
            ShadeSeeker
          </Typography>
        </Box>

        <Typography
          variant="body2"
          sx={{
            color: "secondary.main",
            display: { xs: "none", sm: "block" },
          }}
        >
          Find the softest light of the day
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
