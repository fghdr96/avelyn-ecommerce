import React, { useEffect, useState } from "react";
import { Box, Typography, CircularProgress } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { Link } from "react-router-dom";
import beautyFeatured from "../../assets/item1.jpg";
import fragranceFeatured from "../../assets/item2.jpg";
import homeFeatured from "../../assets/item3.jpg";
import techFeatured from "../../assets/item4.jpg";
import axios from "axios";

const categoryLabel = {
  beauty: "Beauty",
  fragrances: "Fragrance",
  "home-decoration": "Home",
  smartphones: "Tech",
};

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFeatured() {
      try {
        const featuredProducts = [
          {
            category: "beauty",
            image: beautyFeatured,
            index: 0,
          },
          {
            category: "fragrances",
            image: fragranceFeatured,
            index: 0,
          },
          {
            category: "home-decoration",
            image: homeFeatured,
            index: 0,
          },
          {
            category: "smartphones",
            image: techFeatured,
            index: 2,
          },
        ];

        const requests = featuredProducts.map(
          async ({ category, image, index }) => {
            const res = await axios.get(
              `https://dummyjson.com/products/category/${category}`
            );

            const product = res.data.products[index];

            return {
              ...product,
              featuredImage: image,
            };
          }
        );

        const result = await Promise.all(requests);
        setProducts(result);
      } finally {
        setLoading(false);
      }
    }

    loadFeatured();
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          py: 12,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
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
        FEATURED
      </Typography>

      <Typography
        variant="h3"
        sx={{
          textAlign: "center",
          mb: 6,
        }}
      >
        Featured Products
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2,1fr)",
            lg: "repeat(4,1fr)",
          },
          gap: 4,
        }}
      >
        {products.map((product) => (
          <Box
            key={product.id}
            component={Link}
            to={`/product/${product.id}`}
            sx={{
              textDecoration: "none",
              color: "inherit",

              "&:hover img": {
                transform: "scale(1.05)",
              },

              "&:hover .productTitle": {
                color: "primary.dark",
              },

              "&:hover .arrow": {
                transform: "translateX(5px)",
              },
            }}
          >
            <Box
              sx={{
                overflow: "hidden",
                borderRadius: "22px",
                mb: 2,
              }}
            >
              <Box
                component="img"
                src={product.featuredImage}
                alt={product.title}
                sx={{
                  width: "100%",
                  aspectRatio: "1 / 1",
                  objectFit: "cover",
                  display: "block",
                  transition: "transform .6s ease",
                }}
              />
            </Box>

            <Typography
              variant="overline"
              sx={{
                color: "text.secondary",
                letterSpacing: ".18em",
              }}
            >
              {categoryLabel[product.category]}
            </Typography>

            <Typography
              className="productTitle"
              sx={{
                mt: 0.5,
                mb: 1,
                fontWeight: 600,
                fontSize: "1.05rem",
                transition: ".3s",
                minHeight: 52,
              }}
            >
              {product.title}
            </Typography>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: "1.1rem",
                }}
              >
                ${product.price}
              </Typography>

              <ArrowOutwardIcon
                className="arrow"
                sx={{
                  transition: ".3s",
                  fontSize: 20,
                }}
              />
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
