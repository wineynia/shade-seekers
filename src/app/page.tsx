"use client";

import { useState } from "react";
import {
  Container,
  Box,
  TextField,
  MenuItem,
  Button,
  CircularProgress,
  Alert,
  Typography,
} from "@mui/material";
import Grid from "@mui/material/Grid";

import { City, ShadeHour } from "@/types/shade";
import { CITIES } from "@/data/cities";
import { fetchShadeHours } from "@/lib/fetchShade";

import Header from "@/components/Header";
import ShadeCard from "@/components/ShadeCard";

export default function HomePage() {
  const [selectedCityId, setSelectedCityId] = useState<string>("stockholm");
  const [shadeHours, setShadeHours] = useState<ShadeHour[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFetch = async () => {
    setLoading(true);
    setError(null);
    setShadeHours([]);

    const city: City | undefined = CITIES.find(
      (c) => c.id === selectedCityId
    );

    if (!city) {
      setError("City not found.");
      setLoading(false);
      return;
    }

    try {
      const result = await fetchShadeHours(city);
      setShadeHours(result);
    } catch {
      setError("Could not load shade data. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />

      <Container maxWidth="md" sx={{ py: { xs: 4, md: 6 } }}>
        <Box
          sx={{
            mb: 4,
            p: 3,
            borderRadius: 3,
            bgcolor: "background.paper",
            boxShadow: 2,
          }}
        >
          <Typography
            variant="h4"
            component="h1"
            gutterBottom
            sx={{
              color: "primary.main",
              fontWeight: 600,
              textAlign: { xs: "center", md: "left" },
            }}
          >
            Plan your shade-friendly hours
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "grey.700",
              mb: 3,
              textAlign: { xs: "center", md: "left" },
            }}
          >
            Choose a city and discover the hours with gentle UV levels—perfect for walks,
            reading outside, or just existing without being fried.
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 2,
              alignItems: { xs: "stretch", sm: "center" },
            }}
          >
            <TextField
              select
              fullWidth
              label="City"
              value={selectedCityId}
              onChange={(e) => setSelectedCityId(e.target.value)}
              size="small"
            >
              {CITIES.map((city) => (
                <MenuItem key={city.id} value={city.id}>
                  {city.name}
                </MenuItem>
              ))}
            </TextField>

            <Button
              variant="contained"
              color="secondary"
              onClick={handleFetch}
              sx={{
                minWidth: 160,
                fontWeight: 600,
                textTransform: "none",
                bgcolor: "secondary.main",
                color: "#191970",
                "&:hover": { bgcolor: "#c0a0c0" },
              }}
            >
              {loading ? "Loading..." : "Find shade"}
            </Button>
          </Box>

          {loading && (
            <Box sx={{ mt: 3, display: "flex", justifyContent: "center" }}>
              <CircularProgress color="secondary" />
            </Box>
          )}

          {error && (
            <Box sx={{ mt: 3 }}>
              <Alert severity="error">{error}</Alert>
            </Box>
          )}
        </Box>

        {shadeHours.length > 0 && (
          <Box>
            <Typography
              variant="h5"
              sx={{
                mb: 2,
                color: "primary.main",
                textAlign: { xs: "center", md: "left" },
              }}
            >
              Best shade hours today
            </Typography>

            <Grid container spacing={2}>
              {shadeHours.map((hour) => (
                <Grid key={hour.time} size={{xs: 12, sm: 6, md:4}}>
                  <ShadeCard hour={hour} />
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {!loading && !error && shadeHours.length === 0 && (
          <Box sx={{ mt: 4, textAlign: "center", color: "grey.500" }}>
            <Typography variant="body2">
              Pick a city and click <strong>Find shade</strong> to see today’s gentle hours.
            </Typography>
          </Box>
        )}
      </Container>
    </>
  );
}
