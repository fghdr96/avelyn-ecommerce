import { Box, Skeleton } from "@mui/material";

export default function ProductDetailSkeleton() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "minmax(0, 1fr)",
          md: "minmax(0, 1fr) minmax(0, 1fr)",
        },
        gap: { xs: 5, md: 8 },
        mt: 2,
        width: "100%",
        minWidth: 0,
      }}
    >
      {/* Product Gallery Skeleton */}
      <Box
        sx={{
          width: "100%",
          minWidth: 0,
        }}
      >
        <Skeleton
          variant="rounded"
          animation="wave"
          sx={{
            width: "100%",
            height: { xs: 350, md: 520 },
            borderRadius: 4,
          }}
        />

        {/* Thumbnail Skeletons */}
        <Box
          sx={{
            display: "flex",
            gap: 2,
            mt: 2,
            width: "100%",
            minWidth: 0,
            overflowX: "auto",
            overflowY: "hidden",
            pb: 1,

            "&::-webkit-scrollbar": {
              height: 6,
            },

            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "divider",
              borderRadius: 10,
            },
          }}
        >
          {[1, 2, 3, 4].map((item) => (
            <Skeleton
              key={item}
              variant="rounded"
              animation="wave"
              sx={{
                width: 80,
                height: 80,
                minWidth: 80,
                borderRadius: 2,
                flexShrink: 0,
              }}
            />
          ))}
        </Box>
      </Box>

      {/* Product Info Skeleton */}
      <Box
        sx={{
          width: "100%",
          minWidth: 0,
        }}
      >
        <Skeleton width="20%" height={25} animation="wave" />

        <Skeleton
          width="70%"
          height={60}
          animation="wave"
          sx={{
            mt: 2,
            maxWidth: "100%",
          }}
        />

        <Skeleton
          width="30%"
          height={40}
          animation="wave"
          sx={{
            mt: 2,
          }}
        />

        <Skeleton
          width="100%"
          height={25}
          animation="wave"
          sx={{
            mt: 4,
          }}
        />

        <Skeleton width="90%" height={25} animation="wave" />

        <Skeleton width="80%" height={25} animation="wave" />

        <Skeleton
          variant="rounded"
          animation="wave"
          sx={{
            width: 180,
            maxWidth: "100%",
            height: 55,
            borderRadius: 3,
            mt: 5,
          }}
        />
      </Box>
    </Box>
  );
}
