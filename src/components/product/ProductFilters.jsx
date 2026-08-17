import { Box, Button, Chip, Typography } from "@mui/material";

export default function ProductFilters({ filters, setFilters }) {
  const priceOptions = [
    {
      label: "Under $50",
      value: "under50",
    },
    {
      label: "$50 - $100",
      value: "50to100",
    },
    {
      label: "$100+",
      value: "over100",
    },
  ];

  const handlePriceChange = (value) => {
    setFilters((prev) => ({
      ...prev,
      price: prev.price === value ? null : value,
    }));
  };

  const handleRatingChange = () => {
    setFilters((prev) => ({
      ...prev,
      rating: prev.rating === 4 ? null : 4,
    }));
  };

  const clearFilters = () => {
    setFilters({
      price: null,
      rating: null,
    });
  };

  return (
    <Box
      sx={{
        mt: 5,
        mb: 5,
        p: 3,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 4,
        bgcolor: "#FAF8F5",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Typography variant="h6">Filters</Typography>

        {(filters.price || filters.rating) && (
          <Button size="small" onClick={clearFilters}>
            Clear all
          </Button>
        )}
      </Box>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{
          mb: 1.5,
        }}
      >
        Price
      </Typography>

      <Box
        sx={{
          display: "flex",
          gap: 1,
          flexWrap: "wrap",
          mb: 3,
        }}
      >
        {priceOptions.map((option) => (
          <Chip
            key={option.value}
            label={option.label}
            clickable
            onClick={() => handlePriceChange(option.value)}
            sx={{
              borderRadius: "999px",

              bgcolor:
                filters.price === option.value ? "primary.main" : "#F8F6F2",

              border: "1px solid",
              borderColor: "divider",
            }}
          />
        ))}
      </Box>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{
          mb: 1.5,
        }}
      >
        Rating
      </Typography>

      <Chip
        label="★★★★☆ & up"
        clickable
        onClick={handleRatingChange}
        sx={{
          borderRadius: "999px",

          bgcolor: filters.rating === 4 ? "primary.main" : "#F8F6F2",

          border: "1px solid",
          borderColor: "divider",
        }}
      />
    </Box>
  );
}
