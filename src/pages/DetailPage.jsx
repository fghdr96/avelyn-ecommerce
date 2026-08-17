import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Box, Typography } from "@mui/material";
import { getProductById } from "../services/api";
import {
  setSelectedProduct,
  clearSelectedProduct,
  setLoading,
  setError,
} from "../redux/store/slices/productSlice";
import ProductGallery from "../components/product/ProductGallery";
import ProductInfo from "../components/product/ProductInfo";
import ProductBreadcrumbs from "../components/product/ProductBreadcrumbs";
import RelatedProducts from "../components/product/RelatedProducts";
import ProductDetailSkeleton from "../components/product/ProductDetailSkeleton";
import ProductReviews from "../components/product/ProductReviews";

export default function DetailPage() {
  const { id } = useParams();

  const dispatch = useDispatch();

  const { selectedProduct, loading, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        dispatch(setLoading(true));
        dispatch(setError(null));

        const product = await getProductById(id);

        dispatch(setSelectedProduct(product));
      } catch (error) {
        dispatch(setError(error.message));
      } finally {
        dispatch(setLoading(false));
      }
    };
    fetchProduct();
    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [id, dispatch]);

  if (loading) {
    return (
      <Box
        sx={{
          maxWidth: "1440px",
          mx: "auto",
          px: { xs: 3, sm: 5, md: 8 },
          py: { xs: 6, md: 8 },
          mt: 10,
        }}
      >
        <ProductDetailSkeleton />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ mt: 20, textAlign: "center" }}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  if (!selectedProduct) {
    return (
      <Box sx={{ mt: 20, textAlign: "center" }}>
        <Typography>Product not found.</Typography>
      </Box>
    );
  }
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
        <ProductBreadcrumbs product={selectedProduct} />
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              md: "minmax(0, 1fr) minmax(0, 1fr)",
            },
            gap: { xs: 5, md: 8 },
            alignItems: "start",
            width: "100%",
          }}
        >
          <Box
            sx={{
              minWidth: 0,
              width: "100%",
            }}
          >
            <ProductGallery product={selectedProduct} />
          </Box>

          <Box
            sx={{
              minWidth: 0,
              width: "100%",
            }}
          >
            <ProductInfo product={selectedProduct} />
          </Box>
        </Box>
        <RelatedProducts product={selectedProduct} />
        <ProductReviews product={selectedProduct} />
      </Box>
    </>
  );
}
