import { Box, Button, Paper, Typography } from "@mui/material";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import { Link } from "react-router-dom";

export default function OrderSuccess() {
  return (
    <Box
      sx={{
        maxWidth: 700,
        mx: "auto",
        px: 3,
        py: { xs: 8, md: 12 },
        mt: 10,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          textAlign: "center",
          p: { xs: 5, md: 9 },
          borderRadius: 5,
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
        }}
      >
        <Typography variant="overline" color="text.secondary">
          ORDER CONFIRMED
        </Typography>

        <Box
          sx={{
            width: 96,
            height: 96,
            mx: "auto",
            mt: 4,
            mb: 4,
            borderRadius: "50%",
            bgcolor: "primary.light",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <CheckCircleOutlineRoundedIcon
            sx={{
              fontSize: 54,
              color: "primary.dark",
            }}
          />
        </Box>

        <Typography variant="h3">Thank You!</Typography>

        <Typography
          color="text.secondary"
          sx={{
            mt: 2,
            maxWidth: 470,
            mx: "auto",
            lineHeight: 1.8,
          }}
        >
          Your order has been placed successfully. A confirmation email will be
          sent shortly with your order details.
        </Typography>

        <Typography
          variant="body2"
          sx={{
            mt: 4,
            color: "text.secondary",
          }}
        >
          Need help? Our support team is always here for you.
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 2,
            mt: 6,
            flexWrap: "wrap",
          }}
        >
          <Button
            component={Link}
            to="/explore"
            variant="contained"
            endIcon={<ArrowForwardRoundedIcon />}
            sx={{
              px: 4,
              py: 1.5,
              borderRadius: 3,
              fontSize: "0.85rem",
            }}
          >
            Continue Shopping
          </Button>

          <Button
            component={Link}
            to="/"
            variant="outlined"
            startIcon={<HomeRoundedIcon />}
            sx={{
              px: 4,
              py: 1.5,
              borderRadius: 3,
            }}
          >
            Back Home
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
