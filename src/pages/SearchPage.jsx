import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import {
  setAllProducts,
  setLoading,
  setError,
} from "../redux/store/slices/productSlice";
import { getAllStoreProducts } from "../services/api";
import {
  Box,
  Chip,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import ProductGrid from "../components/product/ProductGrid";
import ProductSkeleton from "../components/product/ProductSkeleton";
import categoryMap from "../data/categoryMap";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

export default function SearchPage() {
  const dispatch = useDispatch();

  const { allProducts, loading, error } = useSelector(
    (state) => state.products
  );

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (allProducts.length > 0) return;

    const fetchProducts = async () => {
      try {
        dispatch(setLoading(true));
        dispatch(setError(null));

        const products = await getAllStoreProducts();

        dispatch(setAllProducts(products));
      } catch (error) {
        dispatch(setError(error.message));
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchProducts();
  }, [allProducts.length, dispatch]);

  const matchesQuickCategory = (product, search) => {
    const categories = categoryMap[search];

    if (!categories) return false;

    return categories.includes(product.category);
  };

  const filteredProducts = allProducts.filter((product) => {
    const search = searchTerm.toLowerCase();

    return (
      product.title.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search) ||
      matchesQuickCategory(product, search)
    );
  });

  const quickCategories = Object.keys(categoryMap);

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
        <Box
          sx={{
            textAlign: "center",
            mb: 8,
          }}
        >
          <Typography variant="overline" color="text.secondary">
            SEARCH
          </Typography>

          <Typography
            variant="h2"
            sx={{
              mt: 2,
              mb: 2,
            }}
          >
            Discover beautifully curated products
          </Typography>

          <Typography
            color="text.secondary"
            sx={{
              maxWidth: 550,
              mx: "auto",
            }}
          >
            Search across beauty, technology, home and fragrance.
          </Typography>
        </Box>

        <TextField
          autoFocus
          fullWidth
          placeholder="Search products, brands or categories..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon sx={{ color: "text.secondary" }} />
                </InputAdornment>
              ),

              endAdornment: searchTerm ? (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    onClick={() => setSearchTerm("")}
                    sx={{
                      "&:hover": {
                        bgcolor: "transparent",
                      },
                    }}
                  >
                    <CloseRoundedIcon
                      fontSize="small"
                      sx={{ color: "text.secondary" }}
                    />
                  </IconButton>
                </InputAdornment>
              ) : null,
            },
          }}
          sx={{
            maxWidth: 700,
            mx: "auto",
            display: "block",

            "& .MuiOutlinedInput-root": {
              height: 60,
              bgcolor: "#FAF8F5",
              borderRadius: "999px",

              "& fieldset": {
                borderColor: "divider",
              },

              "&:hover fieldset": {
                borderColor: "primary.main",
              },

              "&.Mui-focused fieldset": {
                borderColor: "primary.main",
              },
            },
          }}
        />

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 1.5,
            mt: 3,
            mb: 6,
          }}
        >
          {quickCategories.map((category) => (
            <Chip
              key={category}
              label={category.charAt(0).toUpperCase() + category.slice(1)}
              clickable
              onClick={() =>
                setSearchTerm(searchTerm === category ? "" : category)
              }
              sx={{
                px: 1,
                height: 40,
                borderRadius: "999px",
                bgcolor:
                  searchTerm.toLowerCase() === category
                    ? "primary.main"
                    : "#FAF8F5",
                color: "text.primary",
                border: "1px solid",
                borderColor: "divider",
                transition: ".25s",

                "&:hover": {
                  bgcolor: "primary.light",
                },
              }}
            />
          ))}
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
        ) : searchTerm === "" ? (
          <Box
            sx={{
              textAlign: "center",
              py: 10,
            }}
          >
            <Typography variant="h5">Start searching</Typography>

            <Typography
              color="text.secondary"
              sx={{
                mt: 2,
              }}
            >
              Search by product name or category.
            </Typography>
          </Box>
        ) : filteredProducts.length === 0 ? (
          <Box
            sx={{
              textAlign: "center",
              py: 10,
            }}
          >
            <Typography variant="h5">No products found</Typography>

            <Typography
              color="text.secondary"
              sx={{
                mt: 2,
              }}
            >
              Try searching with another keyword.
            </Typography>
          </Box>
        ) : (
          <>
            <Typography
              sx={{
                mt: 5,
                mb: 4,
                color: "text.secondary",
              }}
            >
              {filteredProducts.length} result
              {filteredProducts.length !== 1 && "s"}
              {searchTerm && (
                <>
                  {" "}
                  for <strong>"{searchTerm}"</strong>
                </>
              )}
            </Typography>
            <ProductGrid products={filteredProducts} />
          </>
        )}
      </Box>
    </>
  );
}
