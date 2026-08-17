import Box from "@mui/material/Box";
import React, { useEffect, useState } from "react";
import beauty from "../../assets/bannerBeauty.jpg";
import tech from "../../assets/bannerTech.jpg";
import home from "../../assets/bannerHome.jpg";
import fragrance from "../../assets/bannerFragrance.jpg";
import { Link } from "react-router-dom";
import { Button, Typography } from "@mui/material";
const slides = [
  {
    image: beauty,
    category: "Beauty",
    title: "Beauty,\nCurated.",
    description:
      "Thoughtfully selected skincare and makeup for your everyday routine.",
    position: "center",
  },
  {
    image: tech,
    category: "Tech",
    title: "Technology,\nSimplified.",
    description:
      "Smart devices designed to blend beautifully into modern living.",
    position: "63% center",
  },
  {
    image: home,
    category: "Home",
    title: "Spaces,\nMade Warm.",
    description:
      "Minimal home essentials that bring comfort and timeless style.",
    position: "center",
  },
  {
    image: fragrance,
    category: "Fragrance",
    title: "Scents,\nThat Last.",
    description:
      "Elegant fragrances crafted to become part of your daily ritual.",
    position: "65% center",
  },
];

export default function BannerHome() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <Box
        sx={{
          width: "100%",
          height: "100vh",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {slides.map((slide, i) => (
          <Box
            key={i}
            sx={{
              width: "100%",
              height: "100%",
              borderRadius: "28px",
              backgroundImage: `url(${slide.image})`,
              backgroundSize: "cover",
              backgroundPosition: slide.position,
              position: "absolute",
              opacity: index === i ? 1 : 0,
              transition: "opacity 1.2s ease-in-out",
            }}
          ></Box>
        ))}

        <Box
          sx={{
            position: "absolute",
            inset: 0,

            display: "flex",
            alignItems: {
              xs: "flex-end",
              md: "center",
            },

            justifyContent: "flex-start",

            px: {
              xs: 3,
              sm: 5,
              md: 8,
              lg: 12,
            },

            pb: {
              xs: 6,
              md: 0,
            },
          }}
        >
          <Box
            sx={{
              maxWidth: { xs: 320, sm: 420, md: 560 },
              textAlign: "left",
              borderRadius: "20px",
              p: { xs: 2.5, md: 4 },
              position: { xs: "absolute", md: "static" },
              bottom: { xs: 6, md: "auto" },
              left: { xs: 20, md: "auto" },
              right: { xs: 20, md: "auto" },
              background: {
                xs: "rgba(250,248,245,0.28)",
                md: "rgba(250,248,245,0.12)",
              },
              backdropFilter: {
                xs: "blur(4px)",
                md: "blur(3px)",
              },
              border: "1px solid rgba(255,255,255,0.18)",
            }}
          >
            <Typography
              variant="overline"
              sx={{
                display: "block",
                color: "#2B2926",
                mb: 1,
                letterSpacing: ".35em",
                fontWeight: 600,
              }}
            >
              {slides[index].category}
            </Typography>

            <Typography
              variant="h2"
              sx={{
                color: "#2B2926",
                whiteSpace: "pre-line",
                mb: 2,
                fontSize: { xs: "1.5rem", sm: "2.6rem", lg: "3.5rem" },
                lineHeight: { xs: 1.2, sm: 1.3, md: 1.4 },
              }}
            >
              {slides[index].title}
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "#3F3A35",
                mb: { xs: 0.8, sm: 2, md: 5 },
                lineHeight: 1.5,
                maxWidth: 430,
                mx: {
                  xs: "auto",
                  md: 0,
                },
              }}
            >
              {slides[index].description}
            </Typography>

            <Button
              variant="contained"
              component={Link}
              to={`/explore/${slides[index].category.toLowerCase()}`}
              sx={{
                px: 4,
                py: 1.4,
                borderRadius: "999px",

                bgcolor: "primary.main",
                color: "text.primary",

                boxShadow: "none",

                "&:hover": {
                  bgcolor: "primary.dark",
                  boxShadow: "none",
                },
              }}
            >
              Explore Collection
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
}
