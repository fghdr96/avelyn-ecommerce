import { useAuth0 } from "@auth0/auth0-react";
import { Box, Typography, Paper, Button, Avatar } from "@mui/material";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { removeFromWishlist } from "../redux/store/slices/wishlistSlice";
import toast from "react-hot-toast";

export default function WishList() {
  const wishlist = useSelector((state) => state.wishlist.items);
  const dispatch = useDispatch();
  const { isAuthenticated } = useAuth0();

  if (!isAuthenticated) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography variant="h6">
          Please login to view your wishlist.
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        maxWidth: "1440px",
        mx: "auto",
        px: { xs: 3, sm: 5, md: 8 },
        py: { xs: 6, md: 10 },
        minHeight: "100vh",
      }}
    >
      <Typography
        variant="overline"
        sx={{
          display: "block",
          textAlign: "center",
          letterSpacing: ".3em",
          color: "text.secondary",
        }}
      >
        SAVED ITEMS
      </Typography>

      <Typography
        variant="h3"
        sx={{
          textAlign: "center",
          mb: 6,
          mt: 5,
        }}
      >
        My Wishlist
      </Typography>

      {wishlist.length === 0 ? (
        <Paper
          elevation={0}
          sx={{
            p: 8,
            borderRadius: 5,
            textAlign: "center",
            bgcolor: "#fff",
          }}
        >
          <FavoriteBorderRoundedIcon
            sx={{
              fontSize: 60,
              color: "#B6A694",
            }}
          />

          <Typography
            variant="h5"
            sx={{
              mt: 2,
              mb: 1,
            }}
          >
            Your wishlist is empty
          </Typography>

          <Typography
            color="text.secondary"
            sx={{
              mb: 4,
            }}
          >
            Save your favorite products and they'll appear here.
          </Typography>

          <Button component={Link} to="/explore" variant="contained">
            Explore Products
          </Button>
        </Paper>
      ) : (
        <Box
          sx={{
            display: "grid",
            gap: 3,
          }}
        >
          {wishlist.map((item) => (
            <Paper
              key={item.id}
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 4,
                bgcolor: "#fff",

                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                gap: 3,

                justifyContent: "space-between",
                alignItems: {
                  xs: "stretch",
                  sm: "center",
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2.5,
                  width: "100%",
                }}
              >
                <Avatar
                  src={item.images?.[0]}
                  alt={item.title}
                  variant="rounded"
                  sx={{
                    width: 90,
                    height: 90,
                    borderRadius: 3,
                    flexShrink: 0,
                  }}
                />

                <Box>
                  <Typography
                    sx={{
                      fontWeight: 600,
                      lineHeight: 1.4,

                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    color="text.secondary"
                    sx={{
                      mt: 0.5,
                    }}
                  >
                    {item.category}
                  </Typography>

                  <Typography
                    sx={{
                      mt: 1,
                      fontWeight: 700,
                    }}
                  >
                    ${item.price}
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: {
                    xs: "row",
                    sm: "row",
                  },

                  justifyContent: {
                    xs: "space-between",
                    sm: "flex-end",
                  },

                  gap: 1.5,

                  width: {
                    xs: "100%",
                    sm: "auto",
                  },

                  mt: {
                    xs: 1,
                    sm: 0,
                  },
                }}
              >
                <Button
                  component={Link}
                  to={`/product/${item.id}`}
                  endIcon={<ArrowForwardRoundedIcon />}
                  sx={{
                    borderRadius: 3,
                  }}
                >
                  View
                </Button>

                <Button
                  color="inherit"
                  startIcon={<DeleteOutlineRoundedIcon />}
                  onClick={() => {
                    dispatch(removeFromWishlist(item.id));
                    toast.success("Removed from wishlist");
                  }}
                  sx={{
                    flex: { xs: 1, sm: "unset" },
                  }}
                >
                  Remove
                </Button>
              </Box>
            </Paper>
          ))}
        </Box>
      )}
    </Box>
  );
}
