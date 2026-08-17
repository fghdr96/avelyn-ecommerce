import { Box, Typography, Button } from "@mui/material";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        px: 3,
      }}
    >
      <Box
        sx={{
          maxWidth: 650,
          textAlign: "center",
        }}
      >
        <Typography
          sx={{
            fontSize: {
              xs: "7rem",
              md: "10rem",
            },
            fontWeight: 700,
            lineHeight: 1,
            color: "#DED0BF",
            letterSpacing: "-.05em",
          }}
        >
          404
        </Typography>

        <Typography
          variant="h3"
          sx={{
            mt: 3,
          }}
        >
          Page not found
        </Typography>

        <Typography
          color="text.secondary"
          sx={{
            mt: 3,
            maxWidth: 480,
            mx: "auto",
            lineHeight: 1.8,
          }}
        >
          The page you're looking for doesn't exist, has been moved, or may no
          longer be available.
        </Typography>

        <Box
          sx={{
            mt: 6,
            display: "flex",
            justifyContent: "center",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Button
            component={Link}
            to="/"
            variant="contained"
            startIcon={<HomeRoundedIcon />}
            sx={{
              px: 4,
              py: 1.5,
              borderRadius: 3,
            }}
          >
            Back Home
          </Button>

          <Button
            component={Link}
            to="/explore"
            variant="outlined"
            startIcon={<SearchRoundedIcon />}
            sx={{
              px: 4,
              py: 1.5,
              borderRadius: 3,
            }}
          >
            Explore Products
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
