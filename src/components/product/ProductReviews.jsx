import { Avatar, Box, Divider, Rating, Typography } from "@mui/material";

export default function ProductReviews({ product }) {
  const reviews = product.reviews || [];

  if (reviews.length === 0) return null;

  return (
    <Box sx={{ mt: 12 }}>
      <Typography variant="h3" sx={{ mb: 1 }}>
        Customer Reviews
      </Typography>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          mb: 6,
        }}
      >
        <Rating value={product.rating} precision={0.1} readOnly />

        <Typography color="text.secondary">
          {product.rating} • {reviews.length}{" "}
          {reviews.length === 1 ? "Review" : "Reviews"}
        </Typography>
      </Box>

      {reviews.map((review, index) => {
        const initials = review.reviewerName
          .split(" ")
          .map((word) => word[0])
          .join("");

        return (
          <Box key={index}>
            <Box
              sx={{
                display: "flex",
                gap: 3,
                py: 4,
              }}
            >
              <Avatar
                sx={{
                  bgcolor: "#DED0BF",
                  color: "text.primary",
                  fontWeight: 600,
                }}
              >
                {initials}
              </Avatar>

              <Box sx={{ flex: 1 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1,
                  }}
                >
                  <Typography fontWeight={600}>
                    {review.reviewerName}
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    {new Date(review.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </Typography>
                </Box>

                <Rating
                  value={review.rating}
                  readOnly
                  size="small"
                  sx={{ mt: 1 }}
                />

                <Typography
                  color="text.secondary"
                  sx={{
                    mt: 2,
                    lineHeight: 1.8,
                  }}
                >
                  {review.comment}
                </Typography>
              </Box>
            </Box>

            {index !== reviews.length - 1 && <Divider />}
          </Box>
        );
      })}
    </Box>
  );
}
