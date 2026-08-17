import { Box, Button, Typography } from "@mui/material";
import React from "react";
import { useSelector } from "react-redux";
import CartItem from "../components/cart/CartItem";
import { Link, useNavigate } from "react-router-dom";
import OrderSummary from "../components/checkout/OrderSummary";

export default function Cart() {
  const cartItems = useSelector((state) => state.cart.items);
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const navigate = useNavigate();

  return (
    <>
      <Box
        sx={{
          maxWidth: 1200,
          mx: "auto",
          mt: 20,
          px: 3,
        }}
      >
        {cartItems.length === 0 ? (
          <Box
            sx={{
              textAlign: "center",
              py: 10,
            }}
          >
            <Typography variant="h4">Your cart is empty</Typography>

            <Typography color="text.secondary" sx={{ mt: 2 }}>
              Discover something you'll love.
            </Typography>

            <Button
              variant="contained"
              component={Link}
              to="/explore"
              sx={{
                mt: 4,
              }}
            >
              Continue Shopping
            </Button>
          </Box>
        ) : (
          <>
            <Box sx={{ mb: 5 }}>
              <Typography variant="h2">Your Cart</Typography>

              <Typography color="text.secondary" sx={{ mt: 1 }}>
                {totalQuantity} {totalQuantity === 1 ? "item" : "items"}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "1fr 350px",
                },
                gap: 6,
              }}
            >
              <Box>
                {cartItems.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </Box>

              <OrderSummary
                subtotal={subtotal}
                totalQuantity={totalQuantity}
                buttonText="Checkout"
                onButtonClick={() => navigate("/checkout")}
              />
            </Box>
          </>
        )}
      </Box>
    </>
  );
}
