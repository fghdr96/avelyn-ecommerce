import { Box } from "@mui/material";
import { useState } from "react";

export default function ProductGallery({ product }) {
  const uniqueImages = [...new Set(product.images)];

  const [selectedImage, setSelectedImage] = useState(uniqueImages[0]);

  const [position, setPosition] = useState({
    x: 50,
    y: 50,
  });

  const [zoom, setZoom] = useState(false);

  const handleMouseMove = (e) => {
    const {
      left,
      top,
      width,
      height,
    } = e.currentTarget.getBoundingClientRect();

    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setPosition({ x, y });
  };

  return (
    <Box>
      <Box
        onMouseEnter={() => setZoom(true)}
        onMouseLeave={() => setZoom(false)}
        onMouseMove={handleMouseMove}
        sx={{
          bgcolor: "#FAF8F5",
          borderRadius: 5,
          border: "1px solid",
          borderColor: "divider",
          p: { xs: 3, md: 6 },

          display: "flex",
          justifyContent: "center",
          alignItems: "center",

          minHeight: { xs: 350, md: 550 },

          overflow: "hidden",
          cursor: zoom ? "zoom-in" : "pointer",
        }}
      >
        <Box
          component="img"
          src={selectedImage}
          alt={product.title}
          sx={{
            width: "100%",
            maxWidth: 420,
            maxHeight: 420,
            objectFit: "contain",

            transition: "transform .15s ease",

            transform: zoom ? "scale(2)" : "scale(1)",

            transformOrigin: `${position.x}% ${position.y}%`,
          }}
        />
      </Box>

      {uniqueImages.length > 1 && (
        <Box
          sx={{
            display: "flex",
            gap: 2,
            mt: 2,
            overflowX: "auto",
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
          {uniqueImages.map((image, index) => (
            <Box
              key={image}
              onClick={() => setSelectedImage(image)}
              sx={{
                width: 80,
                height: 80,
                flexShrink: 0,

                display: "flex",
                justifyContent: "center",
                alignItems: "center",

                bgcolor: "#FAF8F5",

                borderRadius: 2,

                border: "2px solid",

                borderColor:
                  selectedImage === image ? "primary.main" : "transparent",

                cursor: "pointer",

                transition: ".25s",

                "&:hover": {
                  borderColor: "primary.main",
                },
              }}
            >
              <Box
                component="img"
                src={image}
                alt={`${product.title} ${index + 1}`}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  p: 1,
                }}
              />
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}
