import React from "react";
import BannerHome from "../components/Banner/BannerHome";
import Box from "@mui/material/Box";
import ShopByCategory from "../components/home/ShopByCategory";
import FeaturedProducts from "../components/home/FeaturedProducts";
import LifestyleSection from "../components/home/LifestyleSection";
import TrustIcons from "../components/home/TrustIcons";
import OurPhilosophy from "../components/home/OurPhilosophy";
import NewsLetter from "../components/home/NewsLetter";

export default function Home() {
  return (
    <>
      <Box sx={{ width: "100%", overflowX: "hidden" }}>
        <BannerHome />
        <ShopByCategory />
        <FeaturedProducts />
        <LifestyleSection />
        <TrustIcons />
        <OurPhilosophy />
        <NewsLetter />
      </Box>
    </>
  );
}
