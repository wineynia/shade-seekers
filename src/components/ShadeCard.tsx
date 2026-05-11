"use client"

import { Card, CardContent, Typography, Chip } from "@mui/material";
import { ShadeHour } from "@/types/shade";

type ShadeCardProps = {
  hour: ShadeHour;
};

const ShadeCard = ({ hour }: ShadeCardProps) => {
  const time = new Date(hour.time).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Card
      sx={{
        borderRadius: 3,
        bgcolor: "#f5f5f5",
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      <CardContent>
        <Typography
          variant="subtitle1"
          sx={{ fontWeight: 600, color: "primary.main", mb: 1 }}
        >
          {time}
        </Typography>

        <Typography variant="body2" sx={{ mb: 2, color: "text.secondary" }}>
          {hour.label}
        </Typography>

        <Chip
          label="Safest hour"
          color="secondary"
          size="small"
          sx={{
            fontWeight: 500,
            bgcolor: "secondary.main",
            color: "#191970",
          }}
        />
      </CardContent>
    </Card>
  );
};

export default ShadeCard;
