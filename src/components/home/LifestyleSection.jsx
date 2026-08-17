import React from "react";
import lifeStyleImage from "../../assets/lifestyle.jpg";
import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";
export default function LifestyleSection() {
  return (
    <>
      <Box
        sx={{
          my: { xs: 8, md: 12 },
          height: { xs: 420, md: 700 },
          borderRadius: "28px",
          overflow: "hidden",
          position: "relative",
          backgroundImage: `linear-gradient(rgba(0,0,0,.10),rgba(0,0,0,.28)), url(${lifeStyleImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center 65%",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            px: 3,
          }}
        >
          <Typography
            variant="overline"
            sx={{
              color: "#ffffffcc",
              letterSpacing: ".35em",
            }}
          >
            AVELYN
          </Typography>

          <Typography
            variant="h2"
            sx={{
              color: "#fff",
              mt: 3,
              mb: 3,
              fontWeight: 500,
            }}
          >
            Thoughtfully Chosen.
            <br />
            Beautifully Lived.
          </Typography>

          <Typography
            sx={{
              color: "rgba(255,255,255,.9)",
              maxWidth: 600,
            }}
          >
            Discover essentials that bring calm, comfort and timeless design
            into everyday life.
          </Typography>
          <Button
            variant="outlined"
            component={Link}
            to="/explore"
            sx={{
              mt: 4,
              color: "#fff",
              borderColor: "rgba(255,255,255,.6)",
              borderRadius: "999px",
              px: 4,
              py: 1.2,
              "&:hover": {
                borderColor: "#fff",
                background: "rgba(255,255,255,.08)",
              },
            }}
          >
            Explore Collection
          </Button>
        </Box>
      </Box>
    </>
  );
}
