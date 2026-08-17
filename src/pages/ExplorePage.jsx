import { useParams } from "react-router-dom";
import categoryMap from "../data/categoryMap";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useMemo, useState } from "react";
import { getProductsByCategories } from "../services/api";
import {
  setProducts,
  setLoading,
  setError,
} from "../redux/store/slices/productSlice";

import {
  Box,
  Typography,
  FormControl,
  MenuItem,
  Select,
  Button,
} from "@mui/material";
import ProductGrid from "../components/product/ProductGrid";
import ProductSkeleton from "../components/product/ProductSkeleton";
import categoryInfo from "../data/categoryInfo";
import ProductFilters from "../components/product/ProductFilters";

export default function ExplorePage() {
  const { category } = useParams();

  const dispatch = useDispatch();

  const { products, loading, error } = useSelector((state) => state.products);

  const currentCategory = categoryInfo[category];

  const [sortBy, setSortBy] = useState("featured");
  const [filters, setFilters] = useState({
    price: null,
    rating: null,
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        dispatch(setLoading(true));
        dispatch(setError(null));

        const fetchedProducts = await getProductsByCategories(
          categoryMap[category]
        );

        dispatch(setProducts(fetchedProducts));
      } catch (error) {
        dispatch(setError(error.message));
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchProducts();
  }, [category, dispatch]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      let matchesPrice = true;
      let matchesRating = true;

      if (filters.price === "under50") {
        matchesPrice = product.price < 50;
      }

      if (filters.price === "50to100") {
        matchesPrice = product.price >= 50 && product.price <= 100;
      }

      if (filters.price === "over100") {
        matchesPrice = product.price > 100;
      }

      if (filters.rating) {
        matchesRating = product.rating >= filters.rating;
      }

      return matchesPrice && matchesRating;
    });
  }, [products, filters]);
  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];

    switch (sortBy) {
      case "price-low":
        return sorted.sort((a, b) => a.price - b.price);

      case "price-high":
        return sorted.sort((a, b) => b.price - a.price);

      case "rating":
        return sorted.sort((a, b) => b.rating - a.rating);

      default:
        return sorted;
    }
  }, [filteredProducts, sortBy]);

  return (
    <>
      <Box
        sx={{
          maxWidth: "1440px",
          mx: "auto",
          px: { xs: 3, sm: 5, md: 8 },
          py: { xs: 6, md: 8 },
          mt: 10,
        }}
      >
        <Box sx={{ mb: 7 }}>
          <Typography variant="overline" color="text.secondary">
            COLLECTION
          </Typography>

          <Typography
            variant="h2"
            sx={{
              mt: 1,
            }}
          >
            {currentCategory.title}
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              maxWidth: 600,
              mt: 2,
            }}
          >
            {currentCategory.description}
          </Typography>

          <Box
            sx={{
              mt: 4,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              {loading
                ? "Loading..."
                : ` ${sortedProducts.length} ${
                    sortedProducts.length === 1 ? "product" : "products"
                  }`}
            </Typography>

            <FormControl
              size="small"
              sx={{
                minWidth: 220,

                "& .MuiOutlinedInput-root": {
                  bgcolor: "#FCFBF9",
                  borderRadius: 3,

                  "& fieldset": {
                    borderColor: "divider",
                  },

                  "&:hover fieldset": {
                    borderColor: "primary.main",
                  },

                  "&.Mui-focused fieldset": {
                    borderColor: "primary.main",
                  },
                  "& .MuiSelect-select": {
                    py: 1.4,
                  },
                },
              }}
            >
              <Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <MenuItem value="featured">Featured</MenuItem>

                <MenuItem value="price-low">Price: Low to High</MenuItem>

                <MenuItem value="price-high">Price: High to Low</MenuItem>

                <MenuItem value="rating">Highest Rated</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>

        {loading ? (
          <Box
            sx={{
              display: "grid",

              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2,1fr)",
                md: "repeat(3,1fr)",
                lg: "repeat(4,1fr)",
              },

              gap: 4,
            }}
          >
            {[...Array(8)].map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </Box>
        ) : error ? (
          <Typography color="error">{error}</Typography>
        ) : (
          <>
            <ProductFilters filters={filters} setFilters={setFilters} />

            {loading ? (
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2,1fr)",
                    md: "repeat(3,1fr)",
                    lg: "repeat(4,1fr)",
                  },
                  gap: 4,
                }}
              >
                {[...Array(8)].map((_, index) => (
                  <ProductSkeleton key={index} />
                ))}
              </Box>
            ) : error ? (
              <Typography color="error">{error}</Typography>
            ) : (
              <>
                {sortedProducts.length === 0 ? (
                  <Box sx={{ textAlign: "center", py: 10 }}>
                    <Typography variant="h5">
                      No products match your filters
                    </Typography>
                    <Typography color="text.secondary" sx={{ mt: 2 }}>
                      Try adjusting price or rating to see more results.
                    </Typography>
                    <Button
                      variant="outlined"
                      sx={{ mt: 3 }}
                      onClick={() => setFilters({ price: null, rating: null })}
                    >
                      Clear Filters
                    </Button>
                  </Box>
                ) : (
                  <ProductGrid products={sortedProducts} />
                )}
              </>
            )}
          </>
        )}
      </Box>
    </>
  );
}
