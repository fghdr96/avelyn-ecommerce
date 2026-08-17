import { Box, Button, IconButton } from "@mui/material";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/store/slices/cartSlice";
import {
  addToWishlist,
  removeFromWishlist,
} from "../../redux/store/slices/wishlistSlice";
import { useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import LoginRequiredDialog from "../auth/LoginRequiredDialog";
import toast from "react-hot-toast";
export default function ProductActions({ product }) {
  const dispatch = useDispatch();
  const { isAuthenticated } = useAuth0();
  const [loginDialogOpen, setLoginDialogOpen] = useState(false);

  const wishlistItems = useSelector((state) => state.wishlist.items);
  const isInWishlist = wishlistItems.some((w) => w.id === product.id);

  const handleWishlist = () => {
    if (!isAuthenticated) {
      setLoginDialogOpen(true);
      return;
    }

    if (isInWishlist) {
      dispatch(removeFromWishlist(product.id));
      toast.success("Removed from wishlist");
    } else {
      dispatch(addToWishlist(product));
      toast.success("Added to wishlist");
    }
  };

  return (
    <>
      <Box
        sx={{
          mt: 5,
          display: "flex",
          gap: 2,
          alignItems: "center",
        }}
      >
        <Button
          variant="contained"
          startIcon={<ShoppingBagOutlinedIcon />}
          fullWidth
          onClick={() => {
            dispatch(addToCart(product));
            toast.success("Added to cart");
          }}
          sx={{
            py: 1.5,
            borderRadius: 3,
            bgcolor: "primary.main",
            color: "text.primary",
            boxShadow: "none",

            "&:hover": {
              bgcolor: "primary.dark",
              boxShadow: "none",
            },
          }}
        >
          Add to Cart
        </Button>

        <IconButton
          onClick={handleWishlist}
          sx={{
            width: 56,
            height: 56,
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 3,

            "&:hover": {
              bgcolor: "#F4F1EC",
            },
          }}
        >
          {isInWishlist ? (
            <FavoriteRoundedIcon color="error" />
          ) : (
            <FavoriteBorderRoundedIcon />
          )}
        </IconButton>
      </Box>

      <LoginRequiredDialog
        open={loginDialogOpen}
        onClose={() => setLoginDialogOpen(false)}
      />
    </>
  );
}
