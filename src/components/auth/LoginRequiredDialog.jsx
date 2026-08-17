import {
  Dialog,
  DialogContent,
  DialogTitle,
  Typography,
  Button,
  Box,
} from "@mui/material";

import { useAuth0 } from "@auth0/auth0-react";

export default function LoginRequiredDialog({ open, onClose }) {
  const { loginWithRedirect } = useAuth0();

  const handleLogin = () => {
    loginWithRedirect();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle
        sx={{
          textAlign: "center",
          pt: 4,
        }}
      >
        Save to your wishlist
      </DialogTitle>

      <DialogContent
        sx={{
          textAlign: "center",
          px: 4,
          pb: 4,
        }}
      >
        <Typography
          color="text.secondary"
          sx={{
            mb: 3,
          }}
        >
          Log in to save your favourite products and access them anytime.
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 1.5,
          }}
        >
          <Button onClick={onClose} color="inherit">
            Cancel
          </Button>

          <Button variant="contained" onClick={handleLogin}>
            Log in
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
