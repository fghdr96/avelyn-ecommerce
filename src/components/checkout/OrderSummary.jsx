import { Box, Button, Divider, Typography } from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";

export default function OrderSummary({
  subtotal,
  totalQuantity,
  buttonText,
  loading,
  onButtonClick,
}) {
  const shipping = subtotal >= 100 ? 0 : 10;

  const total = subtotal + shipping;

  return (
    <Box
      sx={{
        position: { md: "sticky" },
        top: 120,
        alignSelf: "start",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 4,
        p: 4,
        bgcolor: "background.paper",
      }}
    >
      <Typography variant="h5">Order Summary</Typography>

      <Typography color="text.secondary" sx={{ mt: 0.5, mb: 4 }}>
        {totalQuantity} {totalQuantity === 1 ? "item" : "items"}
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <Typography color="text.secondary">Subtotal</Typography>

        <Typography fontWeight={600}>${subtotal.toFixed(2)}</Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <Typography color="text.secondary">Shipping</Typography>

        <Typography fontWeight={600}>
          {shipping === 0 ? "FREE" : `$${shipping}`}
        </Typography>
      </Box>

      <Divider sx={{ my: 3 }} />

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 4,
        }}
      >
        <Typography variant="h6">Total</Typography>

        <Typography variant="h6">${total.toFixed(2)}</Typography>
      </Box>

      <Typography
        variant="body2"
        sx={{
          mb: 3,
          textAlign: "center",
        }}
      >
        🔒 Your information is securely processed.
      </Typography>

      <Button
        fullWidth
        variant="contained"
        disabled={loading}
        onClick={onButtonClick}
        sx={{
          py: 1.5,
          borderRadius: 3,
        }}
      >
        {loading ? <CircularProgress size={22} color="inherit" /> : buttonText}
      </Button>
    </Box>
  );
}
