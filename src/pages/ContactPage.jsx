import { useState } from "react";
import { Box, Typography, TextField, Button, Paper, Fade } from "@mui/material";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSuccess(false);
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!form.message.trim()) {
      newErrors.message = "Please enter your message.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess(false);

    if (!validate()) {
      return;
    }

    setLoading(true);

    // Simulating a successful request.
    // Replace this with your real API/email service later.
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);

      setForm({
        name: "",
        email: "",
        message: "",
      });
    }, 1000);
  };

  return (
    <Box
      sx={{
        maxWidth: "800px",
        mx: "auto",
        mt: 10,
        px: { xs: 3, sm: 5 },
        py: { xs: 6, md: 10 },
      }}
    >
      <Typography
        variant="overline"
        sx={{
          display: "block",
          letterSpacing: ".3em",
          color: "text.secondary",
          mb: 2,
        }}
      >
        GET IN TOUCH
      </Typography>

      <Typography
        variant="h2"
        sx={{
          mb: 3,
        }}
      >
        Contact Us
      </Typography>

      <Typography
        color="text.secondary"
        sx={{
          mb: 5,
          lineHeight: 1.8,
          maxWidth: 650,
        }}
      >
        Have a question about an order, a product, or Avelyn? Send us a message
        and we'll get back to you.
      </Typography>

      <Paper
        component="form"
        onSubmit={handleSubmit}
        elevation={0}
        sx={{
          p: { xs: 3, sm: 5 },
          borderRadius: 5,
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "#FAF8F5",
        }}
      >
        <TextField
          fullWidth
          name="name"
          label="Name"
          value={form.name}
          onChange={handleChange}
          error={Boolean(errors.name)}
          helperText={errors.name}
          sx={{
            mb: 3,
            "& .MuiOutlinedInput-root": {
              borderRadius: 3,
              bgcolor: "#fff",
            },
          }}
        />

        <TextField
          fullWidth
          name="email"
          label="Email"
          type="email"
          value={form.email}
          onChange={handleChange}
          error={Boolean(errors.email)}
          helperText={errors.email}
          sx={{
            mb: 3,
            "& .MuiOutlinedInput-root": {
              borderRadius: 3,
              bgcolor: "#fff",
            },
          }}
        />

        <TextField
          fullWidth
          name="message"
          label="Message"
          multiline
          rows={5}
          value={form.message}
          onChange={handleChange}
          error={Boolean(errors.message)}
          helperText={errors.message}
          sx={{
            mb: 3,
            "& .MuiOutlinedInput-root": {
              borderRadius: 3,
              bgcolor: "#fff",
            },
          }}
        />

        <Button
          type="submit"
          variant="contained"
          disabled={loading}
          fullWidth
          sx={{
            py: 1.5,
            borderRadius: 3,
          }}
        >
          {loading ? "Sending..." : "Send Message"}
        </Button>

        <Fade in={success}>
          <Typography
            sx={{
              mt: 3,
              textAlign: "center",
              color: "#4F7A58",
              fontWeight: 500,
            }}
          >
            ✓ Thank you for contacting Avelyn. We'll get back to you soon.
          </Typography>
        </Fade>
      </Paper>
    </Box>
  );
}
