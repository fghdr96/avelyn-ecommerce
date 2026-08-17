import { Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import categoryMap from "../data/categoryMap";
import categoryInfo from "../data/categoryInfo";
import exploreImage from "../assets/explore.jpg";

export default function ExploreLanding() {
  const categories = Object.keys(categoryMap);

  return (
    <Box
      sx={{
        maxWidth: "1440px",
        mx: "auto",
        px: { xs: 3, sm: 5, md: 8 },
        py: { xs: 6, md: 8 },
        mt: 10,
      }}
    >
      <Box
        sx={{
          position: "relative",
          minHeight: { xs: 700, md: 800 },
          borderRadius: 5,
          overflow: "hidden",

          backgroundImage: `
            linear-gradient(
              rgba(248, 246, 242, 0.32),
              rgba(248, 246, 242, 0.32)
            ),
            url(${exploreImage})
          `,

          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            height: "100%",
            minHeight: { xs: 700, md: 800 },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            px: { xs: 3, sm: 6, md: 10 },
            py: { xs: 6, md: 8 },
          }}
        >
          <Box
            sx={{
              textAlign: "center",
              mb: { xs: 5, md: 7 },
            }}
          >
            <Typography variant="overline" color="text.secondary">
              SHOP BY CATEGORY
            </Typography>

            <Typography
              variant="h2"
              sx={{
                mt: 1,
              }}
            >
              Explore Our Collections
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                mt: 2,
                maxWidth: 550,
                mx: "auto",
              }}
            >
              Thoughtfully selected essentials for beauty, technology, home and
              everyday living.
            </Typography>
          </Box>

          <Box
            sx={{
              width: "100%",
              maxWidth: 900,
              mx: "auto",

              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
              },

              gap: 3,
            }}
          >
            {categories.map((cat) => {
              const info = categoryInfo[cat];

              return (
                <Box
                  key={cat}
                  component={Link}
                  to={`/explore/${cat}`}
                  sx={{
                    minHeight: {
                      xs: 190,
                      sm: 220,
                    },

                    p: {
                      xs: 3,
                      sm: 4,
                    },

                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",

                    textDecoration: "none",
                    color: "inherit",

                    bgcolor: "rgba(255, 255, 255, 0.68)",
                    backdropFilter: "blur(8px)",

                    border: "1px solid",
                    borderColor: "rgba(255, 255, 255, 0.8)",
                    borderRadius: 4,

                    transition: "transform .3s ease, box-shadow .3s ease",

                    "&:hover": {
                      transform: "translateY(-5px)",
                      boxShadow: "0 12px 30px rgba(0,0,0,.08)",
                    },
                  }}
                >
                  <Typography variant="overline" color="text.secondary">
                    COLLECTION
                  </Typography>

                  <Typography
                    variant="h5"
                    sx={{
                      mt: 0.5,
                    }}
                  >
                    {info.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mt: 1,
                      maxWidth: 400,
                    }}
                  >
                    {info.description}
                  </Typography>

                  <Typography
                    sx={{
                      mt: 2,
                      fontSize: "0.85rem",
                      fontWeight: 600,
                    }}
                  >
                    Explore →
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
