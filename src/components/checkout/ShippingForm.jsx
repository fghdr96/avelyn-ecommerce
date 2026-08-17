import { Paper, Typography, Grid, TextField, Box } from "@mui/material";
import Autocomplete from "@mui/material/Autocomplete";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import countries from "../../data/countries";

export default function ShippingForm({ formData, setFormData }) {
  const inputStyle = {
    "& .MuiOutlinedInput-root": {
      bgcolor: "#FCFBF9",
      borderRadius: 3,

      "& fieldset": {
        borderColor: "divider",
      },

      "&:hover fieldset": {
        borderColor: "primary.main",
      },

      "&.Mui-focused fieldset": {
        borderColor: "primary.main",
      },
    },
  };
  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 3, md: 5 },
        borderRadius: 4,
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      <Typography variant="h4">Shipping Information</Typography>

      <Typography
        color="text.secondary"
        sx={{
          mt: 1,
          mb: 5,
        }}
      >
        We'll only use this information to deliver your order.
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="First Name"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            autoComplete="given-name"
            sx={inputStyle}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="Last Name"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            autoComplete="family-name"
            sx={inputStyle}
          />
        </Grid>

        <Grid size={12}>
          <TextField
            required
            fullWidth
            label="Email Address"
            name="email"
            value={formData.email}
            onChange={handleChange}
            type="email"
            autoComplete="email"
            sx={inputStyle}
          />
        </Grid>

        <Grid size={12}>
          <TextField
            required
            fullWidth
            label="Phone Number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            autoComplete="tel"
            sx={inputStyle}
          />
        </Grid>

        <Grid size={12}>
          <TextField
            required
            fullWidth
            label="Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            autoComplete="street-address"
            sx={inputStyle}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="City"
            name="city"
            value={formData.city}
            onChange={handleChange}
            autoComplete="address-level2"
            sx={inputStyle}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="Postal Code"
            name="postalCode"
            value={formData.postalCode}
            onChange={handleChange}
            autoComplete="postal-code"
            sx={inputStyle}
          />
        </Grid>

        <Grid size={12}>
          <Autocomplete
            options={countries}
            value={formData.country}
            onChange={(event, newValue) =>
              setFormData({
                ...formData,
                country: newValue,
              })
            }
            getOptionLabel={(option) => option.label}
            popupIcon={<KeyboardArrowDownRoundedIcon />}
            renderOption={(props, option) => {
              const { key, ...rest } = props;

              return (
                <Box
                  component="li"
                  key={key}
                  {...rest}
                  sx={{
                    py: 1.2,
                    px: 2,
                    borderRadius: 2,
                    mx: 1,
                    my: 0.5,
                    "&:hover": {
                      bgcolor: "primary.light",
                    },
                  }}
                >
                  <Typography sx={{ mr: 1.5 }}>{option.flag}</Typography>
                  {option.label}
                </Box>
              );
            }}
            slotProps={{
              paper: {
                sx: {
                  mt: 1,
                  borderRadius: 3,
                  bgcolor: "#FDFCFB",
                  border: "1px solid",
                  borderColor: "divider",
                  boxShadow: "0 10px 30px rgba(0,0,0,.08)",
                },
              },
            }}
            renderInput={(params) => (
              <TextField required {...params} label="Country" sx={inputStyle} />
            )}
          />
        </Grid>
      </Grid>
    </Paper>
  );
}
