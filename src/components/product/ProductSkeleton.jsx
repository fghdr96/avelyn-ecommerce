import { Card, CardContent, Skeleton, Box } from "@mui/material";

export default function ProductSkeleton() {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 4,
        overflow: "hidden",
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      <Box
        sx={{
          bgcolor: "#FAF8F5",
          p: 4,
        }}
      >
        <Skeleton
          variant="rectangular"
          height={220}
          animation="wave"
          sx={{ borderRadius: 2 }}
        />
      </Box>

      <CardContent>
        <Skeleton width="25%" height={20} animation="wave" />

        <Skeleton width="80%" height={30} animation="wave" sx={{ mt: 1 }} />

        <Skeleton width="35%" height={28} animation="wave" sx={{ mt: 2 }} />
      </CardContent>
    </Card>
  );
}
