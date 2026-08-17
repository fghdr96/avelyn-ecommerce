import { Box, Button, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import toast from "react-hot-toast";
import ShippingForm from "../components/checkout/ShippingForm";
import OrderSummary from "../components/checkout/OrderSummary";
import LoginRequiredDialog from "../components/auth/LoginRequiredDialog";
import { clearCart } from "../redux/store/slices/cartSlice";

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthenticated } = useAuth0();

  const cartItems = useSelector((state) => state.cart.items);

  const [loginDialogOpen, setLoginDialogOpen] = useState(false);

  const [placingOrder, setPlacingOrder] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: null,
  });

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // ------------------------
  // Empty cart
  // ------------------------

  if (cartItems.length === 0) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <Typography variant="h4">Your cart is empty</Typography>

        <Typography color="text.secondary" sx={{ mt: 2 }}>
          Add some products before checking out.
        </Typography>
      </Box>
    );
  }

  // ------------------------
  // Login required
  // ------------------------

  if (!isAuthenticated) {
    return (
      <>
        <Box
          sx={{
            minHeight: "70vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            textAlign: "center",
          }}
        >
          <Typography variant="h4">Please log in</Typography>

          <Typography
            color="text.secondary"
            sx={{
              mt: 2,
              mb: 4,
            }}
          >
            You need an account before placing an order.
          </Typography>

          <Button variant="contained" onClick={() => setLoginDialogOpen(true)}>
            Log In
          </Button>
        </Box>

        <LoginRequiredDialog
          open={loginDialogOpen}
          onClose={() => setLoginDialogOpen(false)}
        />
      </>
    );
  }

  // ------------------------
  // Checkout
  // ------------------------

  const handleCheckout = () => {
    const {
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      postalCode,
      country,
    } = formData;

    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !address ||
      !city ||
      !postalCode ||
      !country
    ) {
      toast.error("Please complete all required fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (phone.trim().length < 8) {
      toast.error("Please enter a valid phone number.");
      return;
    }

    setPlacingOrder(true);

    setTimeout(() => {
      dispatch(clearCart());

      toast.success("Order placed successfully!");

      navigate("/order-success");
    }, 1200);
  };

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
      <Typography variant="overline" color="text.secondary">
        CHECKOUT
      </Typography>

      <Typography
        variant="h2"
        sx={{
          mt: 2,
          mb: 6,
        }}
      >
        Secure Checkout
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "1fr 360px",
          },
          gap: 6,
        }}
      >
        <ShippingForm formData={formData} setFormData={setFormData} />

        <OrderSummary
          subtotal={subtotal}
          totalQuantity={totalQuantity}
          loading={placingOrder}
          buttonText={placingOrder ? "Placing Order..." : "Place Order"}
          onButtonClick={handleCheckout}
        />
      </Box>
    </Box>
  );
}
