import React from "react";
import { Box, Typography } from "@mui/material";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import ReplayOutlinedIcon from "@mui/icons-material/ReplayOutlined";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
const services = [
  {
    icon: <LocalShippingOutlinedIcon sx={{ fontSize: 34, color: "#6B6258" }} />,
    title: "Free Shipping",
    text: "Fast, reliable delivery.",
  },
  {
    icon: <VerifiedOutlinedIcon sx={{ fontSize: 34, color: "#6B6258" }} />,
    title: "Secure Payment",
    text: "Safe and secure checkout.",
  },
  {
    icon: <ReplayOutlinedIcon sx={{ fontSize: 34, color: "#6B6258" }} />,
    title: "Easy Returns",
    text: "30-day return policy",
  },
  {
    icon: <AutoAwesomeIcon sx={{ fontSize: 34, color: "#6B6258" }} />,
    title: "Curated Selection",
    text: "Thoughtfully chosen for everyday living.",
  },
];

export default function TrustIcons() {
  return (
    <>
      <Box
        sx={{
          maxWidth: "1440px",
          mx: "auto",
          px: { xs: 3, sm: 5, md: 8 },
          py: { xs: 8, md: 10 },
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2,1fr)",
              lg: "repeat(4,1fr)",
            },
            gap: {
              xs: 5,
              md: 6,
            },
          }}
        >
          {services.map((item) => (
            <Box
              key={item.title}
              sx={{
                textAlign: "center",
                transition: "transform .3s ease, box-shadow .3s ease",

                "&:hover": {
                  transform: "translateY(-4px)",
                },
              }}
            >
              <Box
                sx={{
                  width: 72,
                  height: 72,
                  borderRadius: "50%",
                  bgcolor: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  mb: 2.5,
                  boxShadow: "0 8px 24px rgba(0,0,0,.04)",
                }}
              >
                {item.icon}
              </Box>

              <Typography
                sx={{
                  fontWeight: 600,
                  mb: 1,
                  letterSpacing: ".02em",
                }}
              >
                {item.title}
              </Typography>

              <Typography
                color="text.secondary"
                sx={{
                  fontSize: ".95rem",
                  minHeight: 48,
                }}
              >
                {item.text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </>
  );
}
