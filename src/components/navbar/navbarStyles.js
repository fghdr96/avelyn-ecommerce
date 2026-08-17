 export const iconStyle = {
    fontSize: {
      xs: 20,
      sm: 22,
      md: 25,
    },
  };
 export const iconButtonStyle = {
    color: "text.primary",
    p: {
      xs: 0.8,
      sm: 1,
    },
    textDecoration: "none",
    width: { xs: 30, md: 44 },
    height: { xs: 30, md: 44 },
    borderRadius: "50%",

    transition: "all .25s ease",

    "&:hover": {
      bgcolor: "primary.light",
    },
  };

 export const navButtonStyle = {
    position: "relative",

    "&::after": {
      content: '""',
      position: "absolute",
      bottom: -2,
      left: 0,
      width: 0,
      height: 2,
      backgroundColor: "#1A1A1A",
      transition: "width .3s ease",
    },

    "&:hover::after": {
      width: "100%",
    },
  };

 export const profileMenuItemStyle = {
    py: 1.3,
    px: 2,
    gap: 1.2,

    transition: "background-color .25s ease, opacity .25s ease",
    "&:hover": {
      backgroundColor: "primary.light",
    },
    "&:active": {
      opacity: 0.75,
    },
  };
