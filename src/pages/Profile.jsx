import { useAuth0 } from "@auth0/auth0-react";
import { Avatar, Box, Button, Divider, Paper, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";

export default function Profile() {
  const { user, isAuthenticated, logout, loginWithRedirect } = useAuth0();

  if (!isAuthenticated) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          px: { xs: 3, sm: 4 },
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, sm: 5 },
            borderRadius: { xs: 4, sm: 6 },
            textAlign: "center",
            width: "100%",
            maxWidth: 420,
            background: "rgba(255,255,255,.72)",
            backdropFilter: "blur(18px)",
            border: "1px solid rgba(0,0,0,0.04)",
          }}
        >
          <Typography
            variant="h5"
            sx={{
              pt: 2,
              pb: 1,
              color: "text.primary",
              letterSpacing: ".1em",
            }}
          >
            Welcome to Avelyn
          </Typography>

          <Typography
            color="text.secondary"
            variant="body1"
            sx={{
              my: 2,
              letterSpacing: "0.3px",
              lineHeight: 1.7,
            }}
          >
            Sign in to view your profile and save your favorite products.
          </Typography>

          <Button
            variant="contained"
            onClick={() => loginWithRedirect()}
            sx={{
              backgroundColor: "primary.main",
              mt: 4,
              color: "text.primary",
              borderRadius: 12,
              boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
              transition: "all 0.2s ease",
              border: "1px solid rgba(0,0,0,0.05)",

              "&:hover": {
                backgroundColor: "primary.dark",
                opacity: 0.92,
                boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                transform: "translateY(-1px)",
              },
            }}
          >
            Log In
          </Button>
        </Paper>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        mt: { xs: 4, md: 6 },
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "background.default",
        px: { xs: 3, sm: 4, md: 6 },
        py: { xs: 6, md: 8 },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          background: "rgba(255,255,255,.72)",
          backdropFilter: "blur(18px)",
          width: "100%",
          maxWidth: 460,
          p: { xs: 3, sm: 4, md: 6 },
          textAlign: "center",
          borderRadius: { xs: 4, sm: 7, md: 10 },
          border: "1px solid rgba(0,0,0,0.06)",
          boxSizing: "border-box",
        }}
      >
        <Avatar
          src={user.picture}
          alt={user.name}
          sx={{
            width: { xs: 110, sm: 125, md: 140 },
            height: { xs: 110, sm: 125, md: 140 },
            mx: "auto",
            border: "4px solid rgba(255,255,255,.9)",
            boxShadow: "0 0 20px rgba(0,0,0,0.06)",
          }}
        />

        <Typography
          variant="overline"
          sx={{
            display: "block",
            mt: 3,
            mb: 1,
            textTransform: "none",
            fontSize: "0.85rem",
            color: "text.secondary",
          }}
        >
          Welcome to Avelyn
        </Typography>

        <Typography
          variant="h6"
          sx={{
            mt: 2,
            fontSize: "1rem",
            letterSpacing: "0.3px",
            color: "text.primary",
            wordBreak: "break-word",
          }}
        >
          {user.name}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            mt: 1,
            color: "text.secondary",
            wordBreak: "break-word",
          }}
        >
          {user.email}
        </Typography>

        <Divider sx={{ my: { xs: 3, md: 4 } }} />

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            lineHeight: 1.8,
            mt: 2,
          }}
        >
          Your personal space for managing your wishlist and account.
        </Typography>

        <Button
          startIcon={<FavoriteBorderRoundedIcon />}
          component={Link}
          to="/wishlist"
          variant="outlined"
          fullWidth
          sx={{
            mt: 4,
            mb: 2,
            borderRadius: 12,
            py: 1.2,
            borderColor: "#D8CEC1",
            color: "#6B6258",

            "&:hover": {
              borderColor: "#C8B8A6",
              backgroundColor: "#F7F3EE",
            },
          }}
        >
          Saved Favorites
        </Button>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "primary.main",
            mt: 0,
            color: "text.primary",
            borderRadius: 12,
            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
            transition: "all 0.2s ease",
            border: "1px solid rgba(0,0,0,0.05)",

            "&:hover": {
              backgroundColor: "primary.dark",
              opacity: 0.92,
              boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
              transform: "translateY(-1px)",
            },
          }}
          onClick={() =>
            logout({
              logoutParams: {
                returnTo: window.location.origin,
              },
            })
          }
        >
          Log out
        </Button>
      </Paper>
    </Box>
  );
}
