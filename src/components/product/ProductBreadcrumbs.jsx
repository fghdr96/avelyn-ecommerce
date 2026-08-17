import { Breadcrumbs, Typography, Link } from "@mui/material";
import React from "react";
import { Link as RouterLink } from "react-router-dom";
import categoryMap from "../../data/categoryMap";

export default function ProductBreadcrumbs({ product }) {
  const mainCategory = Object.keys(categoryMap).find((category) =>
    categoryMap[category].includes(product.category)
  );

  const breadcrumbLinkStyles = {
    textDecoration: "none",
    position: "relative",

    "&::after": {
      content: '""',
      position: "absolute",
      left: 0,
      bottom: -3,
      width: "100%",
      height: "1px",
      backgroundColor: "currentColor",
      transform: "scaleX(0)",
      transformOrigin: "right",
      transition: "transform .3s ease",
    },

    "&:hover::after": {
      transform: "scaleX(1)",
      transformOrigin: "left",
    },
  };

  return (
    <>
      <Breadcrumbs
        aria-label="breadcrumb"
        sx={{
          mb: 5,
        }}
      >
        <Link
          component={RouterLink}
          to="/"
          color="inherit"
          sx={{
            ...breadcrumbLinkStyles,
          }}
        >
          Avelyn
        </Link>
        <Link
          component={RouterLink}
          to={`/explore/${mainCategory}`}
          color="inherit"
          sx={{
            ...breadcrumbLinkStyles,
            textTransform: "capitalize",
          }}
        >
          {product.category.replace("-", " ")}
        </Link>
        <Typography
          color="text.primary"
          sx={{
            maxWidth: 250,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {product.title}
        </Typography>
      </Breadcrumbs>
    </>
  );
}
