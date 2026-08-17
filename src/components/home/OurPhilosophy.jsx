import { Box, Typography } from "@mui/material";
import React from "react";

export default function OurPhilosophy() {
  return (
    <>
      <Box
        sx={{
          maxWidth: "900px",
          mx: "auto",
          py: { xs: 10, md: 14 },
          px: { xs: 3, sm: 5, md: 8 },
          textAlign: "center",
        }}
      >
        <Box
          sx={{
            width: 10,
            height: 10,
            border: "1px solid #CDBA9A",
            transform: "rotate(45deg)",
            mx: "auto",
            mb: 3,
          }}
        />

        <Typography
          variant="overline"
          sx={{
            display: "block",
            letterSpacing: ".35em",
            color: "text.secondary",
            mb: 2,
          }}
        >
          OUR PHILOSOPHY
        </Typography>

        <Typography
          variant="h3"
          sx={{
            mb: 4,
            lineHeight: 1.3,
            fontSize: {
              xs: "2rem",
              md: "3rem",
            },
          }}
        >
          Beautiful living starts
          <br />
          with thoughtful choices.
        </Typography>

        <Typography
          sx={{
            maxWidth: 650,
            mx: "auto",
            color: "text.secondary",
            lineHeight: 1.9,
            fontSize: {
              xs: "1rem",
              md: "1.05rem",
            },
          }}
        >
          At Avelyn, we believe beautiful objects should do more than simply
          fill a space. From skincare and fragrance to technology and home
          essentials, every collection is thoughtfully chosen to bring
          simplicity, quality, and timeless design into everyday life.
        </Typography>

        <Box
          sx={{
            width: 80,
            height: "1px",
            bgcolor: "divider",
            mx: "auto",
            mt: 5,
          }}
        />
      </Box>
    </>
  );
}
