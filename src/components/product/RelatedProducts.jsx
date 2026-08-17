import React, { useEffect, useState } from "react";
import { getRelatedProducts } from "../../services/api";
import { Box, Typography } from "@mui/material";
import ProductGrid from "./ProductGrid";
import ProductSkeleton from "./ProductSkeleton";

export default function RelatedProducts({ product }) {
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRelatedProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const products = await getRelatedProducts(product.category, product.id);
        setRelatedProducts(products);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchRelatedProducts();
  }, [product]);

  return (
    <>
      <Box sx={{ mt: 12 }}>
        <Typography
          variant="h4"
          sx={{
            mb: 5,
          }}
        >
          You may also like
        </Typography>

        {loading ? (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
                lg: "repeat(4, 1fr)",
              },
              gap: 4,
            }}
          >
            {[...Array(4)].map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </Box>
        ) : error ? (
          <Typography color="error">{error}</Typography>
        ) : (
          <ProductGrid products={relatedProducts} />
        )}
      </Box>
    </>
  );
}
