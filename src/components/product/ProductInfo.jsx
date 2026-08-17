import { Box, Chip, Rating, Typography } from "@mui/material";
import ProductActions from "./ProductActions";
import ProductDetails from "./ProductDetails";

export default function ProductInfo({ product }) {
  return (
    <Box>
      <Typography variant="overline" color="text.secondary">
        {product.category.replace("-", " ")}
      </Typography>

      <Typography
        variant="h2"
        sx={{
          mt: 1,
        }}
      >
        {product.title}
      </Typography>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          mt: 3,
        }}
      >
        <Rating value={product.rating} precision={0.1} readOnly />

        <Typography color="text.secondary">{product.rating}</Typography>
      </Box>

      <Typography
        variant="h4"
        sx={{
          mt: 4,
        }}
      >
        ${product.price}
      </Typography>

      <Typography
        variant="body1"
        color="text.secondary"
        sx={{
          mt: 4,
          lineHeight: 1.8,
        }}
      >
        {product.description}
      </Typography>

      <Chip
        label={`In Stock (${product.stock})`}
        sx={{
          mt: 4,
          bgcolor: "#F4F1EC",
          color: "#6B6258",
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 2,
          fontWeight: 500,
        }}
      />
      <ProductActions product={product} />
      <ProductDetails product={product} />
    </Box>
  );
}
