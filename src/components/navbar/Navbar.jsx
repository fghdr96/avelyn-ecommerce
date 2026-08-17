import React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import SearchRounded from "@mui/icons-material/SearchRounded";
import ShoppingBagOutlined from "@mui/icons-material/ShoppingBagOutlined";
import PersonOutlineRounded from "@mui/icons-material/PersonOutlineRounded";
import { Link, useNavigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import LogoutIcon from "@mui/icons-material/Logout";
import LoginIcon from "@mui/icons-material/Login";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import { Avatar, Badge } from "@mui/material";
import {
  iconStyle,
  iconButtonStyle,
  navButtonStyle,
  profileMenuItemStyle,
} from "./navbarStyles";
import { useSelector } from "react-redux";

export default function Navbar() {
  const cartItems = useSelector((state) => state.cart.items);
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);

  const handleOpenNavMenu = (event) => setAnchorElNav(event.currentTarget);
  const handleOpenUserMenu = (event) => setAnchorElUser(event.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);
  const handleCloseUserMenu = () => setAnchorElUser(null);
  const { isAuthenticated, loginWithRedirect, logout, user } = useAuth0();
  const navigate = useNavigate();
  const handleWishlist = () => {
    if (isAuthenticated) {
      navigate("/wishlist");
    } else {
      loginWithRedirect();
    }
  };
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          width: "100%",
          zIndex: 100,
        }}
      >
        {/* Shipping Bar */}
        <Box
          sx={{
            bgcolor: "#212121cc",
            backdropFilter: "blur(6px)",
            color: "#fff",
            py: 0.5,
          }}
        >
          <Typography
            sx={{ textAlign: "center", fontSize: 12, letterSpacing: 0.5 }}
          >
            FREE Shipping on orders over $100
          </Typography>
        </Box>

        <AppBar
          position="static"
          sx={{
            width: "95%",
            maxWidth: "1500px",
            mt: 2,
            display: "flex",
            mx: "auto",
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            animation: "fadeIn 0.4s ease",
            borderRadius: "15px",
            backgroundColor: "#fffffff2",
            backdropFilter: "blur(10px)",
          }}
        >
          <Container maxWidth="xl">
            <Toolbar disableGutters sx={{ alignItems: "center" }}>
              {/* Logo (Desktop) */}

              <Typography
                component={Link}
                to="/"
                variant="h5"
                noWrap
                sx={{
                  mr: 2,
                  display: { xs: "none", md: "flex" },
                  fontFamily: '"Sacramento", cursive',
                  fontSize: "2.8rem",
                  fontWeight: 400,
                  letterSpacing: ".08rem",
                  color: "text.primary",
                  textDecoration: "none",
                  transition: "0.3s",
                  "&:hover": { opacity: 0.7 },
                }}
              >
                Avelyn
              </Typography>

              {/* Mobile Menu Button */}
              <Box
                sx={{
                  flex: 1,
                  display: { xs: "flex", md: "none" },
                  justifyContent: "flex-start",
                }}
              >
                <IconButton
                  size="large"
                  onClick={handleOpenNavMenu}
                  sx={{ color: "text.primary", p: 0 }}
                >
                  <MenuIcon />
                </IconButton>

                <Menu
                  anchorEl={anchorElNav}
                  open={Boolean(anchorElNav)}
                  onClose={handleCloseNavMenu}
                  anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                  transformOrigin={{ vertical: "top", horizontal: "left" }}
                  slotProps={{
                    paper: {
                      elevation: 0,
                      sx: {
                        mt: 1.2,
                        minWidth: 190,
                        borderRadius: "18px",
                        backgroundColor: "#fffffff0",
                        backdropFilter: "blur(12px)",
                        border: "1px solid rgba(0,0,0,.05)",
                        boxShadow: "0 10px 30px rgba(0,0,0,.08)",
                        overflow: "hidden",
                      },
                    },
                  }}
                  sx={{ display: { xs: "block", md: "none" } }}
                >
                  {["beauty", "tech", "home", "fragrance"].map((item) => (
                    <MenuItem
                      key={item}
                      component={Link}
                      to={`/explore/${item}`}
                      onClick={handleCloseNavMenu}
                      sx={{
                        px: 2.5,
                        py: 1.5,
                        color: "text.primary",
                        fontSize: 15,
                        fontWeight: 500,
                        textTransform: "capitalize",
                        transition: "all .2s ease",

                        "&:hover": {
                          backgroundColor: "primary.light",
                          transform: "translateX(4px)",
                        },
                        "&:active": {
                          opacity: 0.75,
                        },
                      }}
                    >
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                    </MenuItem>
                  ))}
                </Menu>
              </Box>

              {/* Mobile Logo */}
              <Box
                sx={{
                  flex: 1,
                  display: "flex",
                  justifyContent: "center",
                  pr: { xs: 1.8, sm: 0 },
                }}
              >
                <Typography
                  component={Link}
                  to="/"
                  variant="h5"
                  noWrap
                  sx={{
                    display: { xs: "flex", md: "none" },
                    fontFamily: '"Sacramento", cursive',
                    fontSize: "2.2rem",
                    fontWeight: 400,
                    letterSpacing: ".08rem",
                    color: "text.primary",
                    textDecoration: "none",
                    transition: "0.3s",
                    "&:hover": { opacity: 0.7 },
                  }}
                >
                  Avelyn
                </Typography>
              </Box>

              {/* CENTERED PAGES */}
              <Box
                sx={{
                  flex: 1,
                  display: { xs: "none", md: "flex" },
                  justifyContent: "center",
                  gap: 5,
                  pr: { md: 10, lg: 7 },
                }}
              >
                <Button
                  component={Link}
                  to="/explore/beauty"
                  sx={{
                    ...navButtonStyle,
                    color: "#1A1A1A",
                    fontSize: 15,
                  }}
                >
                  Beauty
                </Button>

                <Button
                  component={Link}
                  to="/explore/tech"
                  sx={{
                    ...navButtonStyle,
                    color: "#1A1A1A",
                    fontSize: 15,
                  }}
                >
                  Tech
                </Button>
                <Button
                  component={Link}
                  to="/explore/home"
                  sx={{
                    ...navButtonStyle,
                    color: "#1A1A1A",
                    fontSize: 15,
                  }}
                >
                  Home
                </Button>
                <Button
                  component={Link}
                  to="/explore/fragrance"
                  sx={{
                    ...navButtonStyle,
                    color: "#1A1A1A",
                    fontSize: 15,
                  }}
                >
                  Fragrance
                </Button>
              </Box>

              {/* Right Icons */}
              <Box
                sx={{
                  flex: 1,
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: { xs: 0, md: 1 },
                }}
              >
                <IconButton sx={iconButtonStyle} component={Link} to="/search">
                  <SearchRounded sx={iconStyle} />
                </IconButton>
                <IconButton sx={iconButtonStyle} onClick={handleWishlist}>
                  <FavoriteBorderRoundedIcon sx={iconStyle} />
                </IconButton>

                <IconButton sx={iconButtonStyle} component={Link} to="/cart">
                  <Badge
                    badgeContent={totalQuantity}
                    color="secondary"
                    invisible={totalQuantity === 0}
                    sx={{
                      "& .MuiBadge-badge": {
                        bgcolor: "primary.main",
                        color: "text.primary",
                        fontWeight: 600,
                        minWidth: 18,
                        height: 18,
                        fontSize: "0.7rem",
                      },
                    }}
                  >
                    <ShoppingBagOutlined sx={iconStyle} />
                  </Badge>
                </IconButton>

                <Tooltip title="Profile">
                  <IconButton onClick={handleOpenUserMenu} sx={iconButtonStyle}>
                    {isAuthenticated ? (
                      <Avatar
                        alt={user?.name || "user"}
                        src={user.picture}
                        sx={{
                          width: { xs: 26, md: 34 },
                          height: { xs: 26, md: 34 },
                          border: "1px solid",
                          borderColor: "primary.light",
                        }}
                      />
                    ) : (
                      <PersonOutlineRounded sx={iconStyle} />
                    )}
                  </IconButton>
                </Tooltip>

                <Menu
                  anchorEl={anchorElUser}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                  anchorOrigin={{ vertical: "top", horizontal: "right" }}
                  transformOrigin={{ vertical: "top", horizontal: "right" }}
                  slotProps={{
                    paper: {
                      elevation: 0,
                      sx: {
                        minWidth: 180,
                        borderRadius: "18px",
                        backgroundColor: "rgba(255,255,255,.95)",
                        backdropFilter: "blur(12px)",
                        border: "1px solid rgba(0,0,0,.05)",
                        boxShadow: "0 10px 30px rgba(0,0,0,.08)",
                        overflow: "hidden",
                      },
                    },
                  }}
                  sx={{ mt: "45px" }}
                >
                  <MenuItem
                    onClick={() => {
                      handleCloseUserMenu();
                      navigate("/profile");
                    }}
                    sx={{
                      ...profileMenuItemStyle,
                    }}
                  >
                    <Typography>Profile</Typography>
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      handleCloseUserMenu();

                      if (isAuthenticated) {
                        navigate("/wishlist");
                      } else {
                        loginWithRedirect();
                      }
                    }}
                    sx={profileMenuItemStyle}
                  >
                    <FavoriteBorderRoundedIcon fontSize="small" />

                    <Typography>Wishlist</Typography>
                  </MenuItem>
                  {/* Auth0 Login / Logout */}
                  {isAuthenticated ? (
                    <MenuItem
                      onClick={() =>
                        logout({
                          logoutParams: { returnTo: window.location.origin },
                        })
                      }
                      sx={{
                        ...profileMenuItemStyle,
                      }}
                    >
                      <LogoutIcon fontSize="small" />
                      <Typography
                        variant="body1"
                        sx={{
                          fontWeight: "400",
                        }}
                      >
                        Logout
                      </Typography>
                    </MenuItem>
                  ) : (
                    <MenuItem
                      onClick={() => loginWithRedirect()}
                      sx={{
                        ...profileMenuItemStyle,
                      }}
                    >
                      <LoginIcon fontSize="small" />
                      <Typography variant="body1" sx={{ fontWeight: "400" }}>
                        Login
                      </Typography>
                    </MenuItem>
                  )}
                </Menu>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
      </Box>
    </>
  );
}
