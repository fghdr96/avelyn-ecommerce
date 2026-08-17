import React, { useState } from "react";
import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  IconButton,
  Typography,
  Box,
} from "@mui/material";

import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  addToWishlist,
  removeFromWishlist,
} from "../../redux/store/slices/wishlistSlice";
import { useAuth0 } from "@auth0/auth0-react";
import LoginRequiredDialog from "../auth/LoginRequiredDialog";
import toast from "react-hot-toast";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const { isAuthenticated } = useAuth0();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const isInWishlist = wishlistItems.some((w) => w.id === product.id);

  const [loginDialogOpen, setLoginDialogOpen] = useState(false);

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
      <Card
        elevation={0}
        sx={{
          position: "relative",
          borderRadius: 4,
          overflow: "hidden",
          bgcolor: "background.paper",
          border: "1px solid",
          borderColor: "divider",
          transition: ".35s",

          "&:hover": {
            transform: "translateY(-6px)",
            boxShadow: "0 12px 35px rgba(0,0,0,.06)",
          },

          "&:hover img": {
            transform: "scale(1.05)",
          },
        }}
      >
        <IconButton
          onClick={handleWishlist}
          sx={{
            position: "absolute",
            top: 12,
            right: 12,
            zIndex: 2,
            bgcolor: "rgba(255,255,255,.9)",

            "&:hover": {
              bgcolor: "#fff",
            },
          }}
        >
          {isInWishlist ? (
            <FavoriteRoundedIcon color="error" />
          ) : (
            <FavoriteBorderRoundedIcon />
          )}
        </IconButton>

        <CardActionArea component={Link} to={`/product/${product.id}`}>
          <Box
            sx={{
              bgcolor: "#FAF8F5",
              p: 4,
            }}
          >
            <CardMedia
              component="img"
              image={product.images[0]}
              alt={product.title}
              sx={{
                height: 210,
                objectFit: "contain",
                transition: ".35s",
              }}
            />
          </Box>

          <CardContent sx={{ p: 3 }}>
            <Typography variant="overline" color="text.secondary">
              {product.category.replace("-", " ")}
            </Typography>

            <Typography
              variant="h6"
              sx={{
                mt: 0.5,
                minHeight: 60,
              }}
            >
              {product.title}
            </Typography>

            <Typography
              variant="h6"
              sx={{
                mt: 2,
                fontWeight: 700,
                color: "text.primary",
              }}
            >
              ${product.price}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
      <LoginRequiredDialog
        open={loginDialogOpen}
        onClose={() => setLoginDialogOpen(false)}
      />
    </>
  );
}
