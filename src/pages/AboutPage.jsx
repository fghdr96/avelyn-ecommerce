import {
  Box,
  Container,
  Divider,
  Grid,
  Paper,
  Typography,
} from "@mui/material";

export default function AboutPage() {
  return (
    <Box
      sx={{
        mt: 10,
        py: { xs: 8, md: 12 },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            textAlign: "center",
            maxWidth: 760,
            mx: "auto",
            mb: 12,
          }}
        >
          <Typography
            variant="overline"
            color="text.secondary"
            sx={{
              letterSpacing: ".25em",
            }}
          >
            OUR STORY
          </Typography>

          <Typography
            variant="h2"
            sx={{
              mt: 2,
              mb: 4,
            }}
          >
            Thoughtfully Curated.
            <br />
            Designed for Everyday Living.
          </Typography>

          <Typography
            color="text.secondary"
            sx={{
              lineHeight: 1.9,
              fontSize: "1.05rem",
            }}
          >
            Avelyn was created with one simple belief — beautiful products
            should make everyday life feel calmer, easier and more inspiring.
            Rather than offering endless choices, we focus on carefully selected
            essentials across beauty, technology, home and fragrance.
          </Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{
            bgcolor: "#FAF8F5",
            borderRadius: 5,
            p: { xs: 4, md: 7 },
            mb: 10,
          }}
        >
          <Typography
            variant="h4"
            sx={{
              mb: 3,
            }}
          >
            Our Philosophy
          </Typography>

          <Typography
            color="text.secondary"
            sx={{
              lineHeight: 1.9,
            }}
          >
            We believe quality matters more than quantity. Every collection is
            inspired by timeless design, thoughtful craftsmanship and products
            that naturally fit into modern lifestyles. Whether it's skincare,
            technology, home essentials or fragrance, every item is chosen to
            combine beauty, functionality and simplicity.
          </Typography>
        </Paper>

        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                height: "100%",
                borderRadius: 4,
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography variant="h5" sx={{ mb: 2 }}>
                Curated
              </Typography>

              <Typography color="text.secondary" lineHeight={1.8}>
                Every product is carefully selected rather than simply added to
                a catalog. We value quality over quantity.
              </Typography>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                height: "100%",
                borderRadius: 4,
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography variant="h5" sx={{ mb: 2 }}>
                Timeless
              </Typography>

              <Typography color="text.secondary" lineHeight={1.8}>
                We prefer products with lasting value instead of following
                short-lived trends.
              </Typography>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                height: "100%",
                borderRadius: 4,
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography variant="h5" sx={{ mb: 2 }}>
                Everyday Luxury
              </Typography>

              <Typography color="text.secondary" lineHeight={1.8}>
                We believe beautiful design should be part of everyday life, not
                reserved for special occasions.
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        <Divider sx={{ my: 10 }} />

        <Box
          sx={{
            maxWidth: 760,
            mx: "auto",
            textAlign: "center",
          }}
        >
          <Typography
            variant="h4"
            sx={{
              mb: 3,
            }}
          >
            More than shopping.
          </Typography>

          <Typography
            color="text.secondary"
            sx={{
              lineHeight: 1.9,
            }}
          >
            Avelyn is about creating a slower, calmer and more intentional way
            of living through products that feel meaningful, useful and
            beautifully designed.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
