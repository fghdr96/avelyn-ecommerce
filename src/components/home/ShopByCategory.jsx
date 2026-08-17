import React from "react";
import { Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import beauty from "../../assets//beauty.jpg";
import tech from "../../assets/tech.jpg";
import home from "../../assets/home.jpg";
import fragrance from "../../assets/fragrance.jpg";

const categories = [
  {
    key: "beauty",
    title: "Beauty",
    image: beauty,
  },
  {
    key: "tech",
    title: "Tech",
    image: tech,
  },
  {
    key: "home",
    title: "Home",
    image: home,
  },
  {
    key: "fragrance",
    title: "Fragrance",
    image: fragrance,
  },
];

export default function ShopByCategory() {
  return (
    <>
      <Box
        sx={{
          maxWidth: "1440px",
          mx: "auto",
          py: { xs: 8, md: 12 },
          px: { xs: 3, sm: 5, md: 8 },
        }}
      >
        <Typography
          variant="overline"
          sx={{
            display: "block",
            textAlign: "center",
            letterSpacing: ".35em",
            color: "text.secondary",
            mb: 1,
          }}
        >
          DISCOVER
        </Typography>

        <Typography
          variant="h3"
          sx={{
            textAlign: "center",
            mb: 6,
            color: "text.primary",
          }}
        >
          Shop by Category
        </Typography>

        <Box
          sx={{
            display: "grid",

            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2,1fr)",
              lg: "repeat(4,1fr)",
            },

            gap: 3,
          }}
        >
          {categories.map((category) => (
            <Box
              key={category.key}
              component={Link}
              to={`/explore/${category.key}`}
              sx={{
                position: "relative",

                display: "block",

                aspectRatio: "4 / 5",

                overflow: "hidden",

                borderRadius: "22px",

                textDecoration: "none",

                "&:hover img": {
                  transform: "scale(1.05)",
                },

                "&:hover .overlay": {
                  background:
                    "linear-gradient(to top, rgba(0,0,0,.45), rgba(0,0,0,.05))",
                },
                "&:hover .titleText": {
                  opacity: 1,
                },
                "&:hover .exploreText": {
                  opacity: 1,
                },
                "&:hover .content": {
                  transform: "translateY(-6px)",
                },
              }}
            >
              <Box
                component="img"
                src={category.image}
                alt={category.title}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform .8s ease",
                  display: "block",
                }}
              />

              <Box
                className="overlay"
                sx={{
                  position: "absolute",
                  inset: 0,

                  background:
                    "linear-gradient(to top, rgba(0,0,0,.28), rgba(0,0,0,0))",

                  transition: ".4s ease",
                }}
              />

              <Box
                className="content"
                sx={{
                  position: "absolute",
                  left: 24,
                  bottom: 24,
                  transition: "transform .35s ease",
                }}
              >
                <Typography
                  className="titleText"
                  variant="h5"
                  sx={{
                    color: "#fff",
                    mb: 0.5,
                    opacity: {
                      xs: 1,
                      md: 0,
                    },
                    transition: "opacity .35s ease",
                  }}
                >
                  {category.title}
                </Typography>

                <Typography
                  className="exploreText"
                  sx={{
                    opacity: {
                      xs: 1,
                      md: 0,
                    },
                    transition: "opacity .35s ease",
                    color: "rgba(255,255,255,.88)",
                    fontWeight: 500,
                  }}
                >
                  Explore →
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </>
  );
}
