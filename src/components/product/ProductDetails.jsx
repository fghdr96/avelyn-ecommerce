import { Box, Divider, Stack, Typography } from "@mui/material";

export default function ProductDetails({ product }) {
  return (
    <Box sx={{ mt: 7 }}>
      <Typography variant="h6" sx={{ mb: 3 }}>
        Product Details
      </Typography>

      <Stack spacing={2}>
        <DetailRow label="Brand" value={product.brand} />

        <Divider />

        <DetailRow label="Category" value={product.category} />

        <Divider />

        <DetailRow label="SKU" value={product.sku} />

        <Divider />

        <DetailRow
          label="Weight"
          value={product.weight ? `${product.weight} g` : "—"}
        />

        <Divider />

        <DetailRow
          label="Warranty"
          value={product.warrantyInformation || "—"}
        />

        <Divider />

        <DetailRow label="Shipping" value={product.shippingInformation} />
      </Stack>
    </Box>
  );
}

function DetailRow({ label, value }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Typography color="text.secondary">{label}</Typography>

      <Typography
        sx={{
          fontWeight: 500,
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}
