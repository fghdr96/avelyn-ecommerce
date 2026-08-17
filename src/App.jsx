import React from "react";
import { BrowserRouter } from "react-router-dom";
import Rout from "./routes/Rout";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import { Toaster } from "react-hot-toast";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <ScrollToTop />
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 2500,
            style: {
              background: "#FAF8F5",
              color: "#1A1A1A",
              border: "1px solid #E5E1DA",
              borderRadius: "16px",
              boxShadow: "0 8px 24px rgba(0,0,0,.08)",
              padding: "14px 18px",
            },
            success: {
              iconTheme: {
                primary: "#B6A694",
                secondary: "#fff",
              },
            },
          }}
        />

        <Navbar />

        <Rout />

        <Footer />
      </BrowserRouter>
    </>
  );
}
