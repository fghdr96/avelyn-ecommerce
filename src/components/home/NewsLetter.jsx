import React, { useState } from "react";
import { Box, Typography, TextField, Button, Fade } from "@mui/material";

export default function NewsLetter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setError("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setSuccess(false);
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setEmail("");
    }, 1000);
  };

  return (
    <>
      <Box
        sx={{
          maxWidth: "760px",
          mx: "auto",
          py: { xs: 10, md: 14 },
          px: { xs: 3, sm: 5 },
          textAlign: "center",
        }}
      >
        <Box
          sx={{
            width: 10,
            height: 10,
            bgcolor: "#C7B8A3",
            transform: "rotate(45deg)",
            mx: "auto",
            mb: 4,
          }}
        />

        <Typography
          variant="overline"
          sx={{
            display: "block",
            letterSpacing: ".35em",
            color: "text.secondary",
            mb: 2,
          }}
        >
          STAY INSPIRED
        </Typography>

        <Typography
          variant="h3"
          sx={{
            mb: 3,
            lineHeight: 1.3,
          }}
        >
          A little inspiration,
          <br />
          delivered occasionally.
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "text.secondary",
            maxWidth: 520,
            mx: "auto",
            lineHeight: 1.8,
            mb: 5,
          }}
        >
          Receive curated collections, timeless essentials, and thoughtful
          updates from Avelyn.
        </Typography>

        <Box sx={{ maxWidth: 600, mx: "auto" }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: {
                xs: 1.5,
                sm: 2,
              },
              alignItems: "flex-start",
            }}
          >
            <TextField
              fullWidth
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={Boolean(error)}
              helperText={null} // IMPORTANT
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "999px",
                  bgcolor: "#fff",
                },
              }}
            />

            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={loading}
              sx={{
                width: {
                  xs: "100%",
                  sm: "auto",
                },
                height: 56,
                minWidth: {
                  xs: "100%",
                  sm: 170,
                },
                flexShrink: 0,
                borderRadius: "999px",
              }}
            >
              {loading ? "Joining..." : "Join Avelyn"}
            </Button>
          </Box>

          <Box
            sx={{
              minHeight: 24,
              mt: 1,
            }}
          >
            {error && (
              <Typography
                color="error"
                sx={{
                  fontSize: ".875rem",
                  textAlign: { xs: "center", sm: "left" },
                }}
              >
                {error}
              </Typography>
            )}
          </Box>
        </Box>

        <Fade in={success}>
          <Typography
            sx={{
              mt: 2,
              color: "#4F7A58",
              fontWeight: 500,
            }}
          >
            ✓ Thank you for subscribing to Avelyn.
          </Typography>
        </Fade>
      </Box>
    </>
  );
}
