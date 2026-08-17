import { Box, Paper, Typography } from "@mui/material";

export default function TermsConditionsPage() {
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
      <Typography
        variant="overline"
        sx={{
          display: "block",
          letterSpacing: ".3em",
          color: "text.secondary",
          mb: 2,
        }}
      >
        LEGAL
      </Typography>

      <Typography
        variant="h2"
        sx={{
          mt: 2,
          mb: 2,
        }}
      >
        Terms & Conditions
      </Typography>

      <Typography
        color="text.secondary"
        sx={{
          maxWidth: 760,
          lineHeight: 1.8,
          mb: 6,
        }}
      >
        By accessing or using Avelyn, you agree to these Terms & Conditions.
        Please read them carefully before using our website or placing an order.
      </Typography>

      <Paper
        elevation={0}
        sx={{
          p: { xs: 4, md: 6 },
          borderRadius: 4,
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "#FAF8F5",
        }}
      >
        <Section
          title="Use of Our Website"
          text="You agree to use this website only for lawful purposes and in a manner that does not interfere with the experience of other visitors or the operation of the website."
        />

        <Section
          title="Products & Availability"
          text="All products displayed on our website are subject to availability. Product information, images, descriptions, and availability may change from time to time."
        />

        <Section
          title="Pricing"
          text="We make reasonable efforts to keep product prices accurate. However, occasional errors may occur. We reserve the right to correct pricing errors or update prices when necessary."
        />

        <Section
          title="Orders"
          text="When you place an order, the information you provide must be accurate and complete. An order is considered accepted only after it has been processed and confirmed."
        />

        <Section
          title="Payments"
          text="You agree to provide valid payment information when completing a purchase. Payment processing may be handled through third-party payment providers."
        />

        <Section
          title="Shipping"
          text="Estimated delivery times are provided for convenience only. Delivery times may vary depending on location, shipping carrier, availability, and circumstances outside our control."
        />

        <Section
          title="Returns & Refunds"
          text="Returns and refunds may be subject to specific conditions and time limits. Please contact our support team if you have questions regarding a purchase or potential return."
        />

        <Section
          title="Intellectual Property"
          text="All content on this website, including images, graphics, text, logos, and designs, is owned by Avelyn or its respective licensors and may not be copied, reproduced, modified, or distributed without permission."
        />

        <Section
          title="User Accounts"
          text="If you create an account, you are responsible for keeping your account information secure and for the activity associated with your account."
        />

        <Section
          title="Limitation of Liability"
          text="To the maximum extent permitted by applicable law, Avelyn shall not be liable for indirect, incidental, or consequential damages arising from the use of this website or its products."
        />

        <Section
          title="Changes to These Terms"
          text="We may update these Terms & Conditions from time to time. Any changes will be reflected on this page. Continued use of the website after changes are published constitutes acceptance of the updated terms."
        />

        <Section
          title="Contact Us"
          text="If you have questions about these Terms & Conditions, please contact us through our Contact page."
        />

        <Box sx={{ mt: 6 }}>
          <Typography variant="body2" color="text.secondary">
            Last updated: July 2026
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}

function Section({ title, text }) {
  return (
    <Box sx={{ mb: 5 }}>
      <Typography
        variant="h5"
        sx={{
          mb: 2,
        }}
      >
        {title}
      </Typography>

      <Typography
        color="text.secondary"
        sx={{
          lineHeight: 1.9,
        }}
      >
        {text}
      </Typography>
    </Box>
  );
}
