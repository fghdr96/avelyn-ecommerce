import React from "react";
import { Box, Typography, Stack, IconButton } from "@mui/material";
import { Link } from "react-router-dom";
import InstagramIcon from "@mui/icons-material/Instagram";
import PinterestIcon from "@mui/icons-material/Pinterest";
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

export default function Footer() {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Box
      component="footer"
      sx={{
        mt: { xs: 10, md: 14 },
        pt: { xs: 8, md: 10 },
        pb: 5,
        borderTop: "1px solid rgba(0,0,0,.08)",
      }}
    >
      <Box
        sx={{
          maxWidth: "1440px",
          mx: "auto",
          px: { xs: 3, sm: 5, md: 8 },
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1.6fr 1fr 1fr",
            },
            gap: { xs: 7, md: 10 },
          }}
        >
          <Box
            sx={{
              textAlign: { xs: "center", md: "left" },
              mx: { xs: "auto", md: 0 },
            }}
          >
            <Typography
              variant="h4"
              sx={{
                letterSpacing: ".08em",
                mb: 2,
              }}
            >
              AVELYN
            </Typography>

            <Typography
              sx={{
                fontSize: ".82rem",
                textTransform: "uppercase",
                letterSpacing: ".14em",
                color: "text.secondary",
                mb: 2,
              }}
            >
              Beauty • Tech • Home • Fragrance
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                maxWidth: 360,
                mx: { xs: "auto", md: 0 },
                lineHeight: 1.8,
              }}
            >
              Curated beauty, technology, home and fragrance essentials designed
              for calm, modern living.
            </Typography>
          </Box>

          <Box
            sx={{
              textAlign: { xs: "center", sm: "center", md: "left" },
              display: "flex",
              flexDirection: "column",
              alignItems: { xs: "center", sm: "center", md: "flex-start" },
            }}
          >
            <Typography sx={{ fontWeight: 600, mb: 2 }}>Shop</Typography>

            <Stack
              spacing={1.3}
              sx={{
                alignItems: { xs: "center", md: "flex-start" },
                justifyContent: { xs: "center", md: "flex-start" },
              }}
            >
              <FooterLink to="/explore/beauty">Beauty</FooterLink>
              <FooterLink to="/explore/tech">Tech</FooterLink>
              <FooterLink to="/explore/home">Home</FooterLink>
              <FooterLink to="/explore/fragrance">Fragrance</FooterLink>
            </Stack>
          </Box>

          <Box
            sx={{
              textAlign: { xs: "center", sm: "center", md: "left" },
              display: "flex",
              flexDirection: "column",
              alignItems: { xs: "center", sm: "center", md: "flex-start" },
            }}
          >
            <Typography sx={{ fontWeight: 600, mb: 2 }}>Company</Typography>

            <Stack
              spacing={1.3}
              sx={{
                alignItems: { xs: "center", md: "flex-start" },
                justifyContent: { xs: "center", md: "flex-start" },
              }}
            >
              <FooterLink to="/contact">Contact</FooterLink>
              <FooterLink to="/privacy">Privacy Policy</FooterLink>
              <FooterLink to="/terms">Terms & Conditions</FooterLink>
              <FooterLink to="/about">About</FooterLink>
            </Stack>
          </Box>
        </Box>

        <Box
          sx={{
            height: 1,
            bgcolor: "rgba(0,0,0,.08)",
            my: { xs: 6, md: 7 },
          }}
        />

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            gap: 3,
          }}
        >
          <Stack direction="row" spacing={1}>
            <SocialButton href="https://instagram.com">
              <InstagramIcon />
            </SocialButton>

            <SocialButton href="https://pinterest.com">
              <PinterestIcon />
            </SocialButton>

            <SocialButton href="https://facebook.com">
              <FacebookOutlinedIcon />
            </SocialButton>
          </Stack>

          <Typography color="text.secondary" sx={{ fontSize: ".92rem" }}>
            © {new Date().getFullYear()} Avelyn
          </Typography>

          {/* Back to top */}
          <Typography
            onClick={scrollTop}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              cursor: "pointer",
              color: "text.secondary",
              transition: ".3s",
              "&:hover": { color: "primary.dark" },
              transform: "translateY(-2px)",
            }}
          >
            Back to top
            <KeyboardArrowUpIcon fontSize="small" />
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

function FooterLink({ children, to }) {
  return (
    <Typography
      component={Link}
      to={to}
      sx={{
        display: "inline-block",
        position: "relative",
        textDecoration: "none",
        color: "text.secondary",
        transition: "color .3s ease",

        "&::after": {
          content: '""',
          position: "absolute",
          left: "50%",
          bottom: -3,
          width: 0,
          height: "1px",
          backgroundColor: "#6B6258",
          transform: "translateX(-50%)",
          transition: "width .3s ease",
        },

        "&:hover": {
          color: "#6B6258",
        },

        "&:hover::after": {
          width: "100%",
        },
      }}
    >
      {children}
    </Typography>
  );
}
function SocialButton({ href, children }) {
  return (
    <IconButton
      component="a"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      sx={{
        color: "#6B6258",
        bgcolor: "#fff",
        boxShadow: "0 4px 12px rgba(0,0,0,.04)",
        transition: ".3s",
        "&:hover": {
          bgcolor: "#EFEAE3",
          transform: "translateY(-2px)",
        },
      }}
    >
      {children}
    </IconButton>
  );
}
