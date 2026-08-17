import { Box, Typography, IconButton } from "@mui/material";
import toast from "react-hot-toast";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import { useDispatch } from "react-redux";
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "../../redux/store/slices/cartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: { xs: 2, sm: 3 },
        py: 3,
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Box
        component="img"
        src={item.images[0]}
        alt={item.title}
        sx={{
          width: { xs: 90, sm: 120 },
          height: { xs: 90, sm: 120 },
          objectFit: "contain",
          bgcolor: "#FAF8F5",
          borderRadius: 2,
        }}
      />

      <Box sx={{ flex: 1 }}>
        <Typography
          variant="h6"
          sx={{
            fontSize: { xs: "1rem", sm: "1.2rem" },
          }}
        >
          {item.title}
        </Typography>

        <Typography color="text.secondary">${item.price}</Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            width: "fit-content",
            mt: 2,
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 2,
            overflow: "hidden",
          }}
        >
          <IconButton
            size="small"
            onClick={() => dispatch(decreaseQuantity(item.id))}
            sx={{
              borderRadius: 0,
              width: 36,
              height: 36,
            }}
          >
            −
          </IconButton>

          <Typography
            sx={{
              minWidth: 32,
              textAlign: "center",
              fontSize: "0.9rem",
            }}
          >
            {item.quantity}
          </Typography>

          <IconButton
            size="small"
            onClick={() => dispatch(increaseQuantity(item.id))}
            sx={{
              borderRadius: 0,
              width: 36,
              height: 36,
            }}
          >
            +
          </IconButton>
        </Box>
      </Box>

      <IconButton
        onClick={() => {
          dispatch(removeFromCart(item.id));
          toast.success("Removed from cart");
        }}
      >
        <DeleteOutlineRoundedIcon />
      </IconButton>
    </Box>
  );
}
