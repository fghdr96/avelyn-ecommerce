import { Box, Paper, Typography } from "@mui/material";

export default function PrivacyPolicyPage() {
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
        Privacy Policy
      </Typography>

      <Typography
        color="text.secondary"
        sx={{
          maxWidth: 760,
          lineHeight: 1.8,
          mb: 6,
        }}
      >
        Your privacy matters to us. This Privacy Policy explains how Avelyn
        handles information when you browse our website, create an account, or
        interact with our services.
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
          title="Information We Collect"
          text="Depending on how you use Avelyn, we may collect information such as your name, email address, account information, shipping details, and information you provide when contacting us or placing an order."
        />

        <Section
          title="Account Information"
          text="If you create an account, authentication may be handled through Auth0. Account-related information provided during authentication may be used to identify your account and provide features such as your profile and wishlist."
        />

        <Section
          title="How We Use Your Information"
          text="We may use your information to provide and improve our services, manage your account, process purchases, provide customer support, maintain your wishlist, and communicate important information related to your account or orders."
        />

        <Section
          title="Payment Information"
          text="Payment information may be processed through third-party payment providers. Avelyn does not store complete payment card information on its own systems."
        />

        <Section
          title="Cookies & Local Storage"
          text="Avelyn may use browser storage technologies such as local storage to remember certain preferences or application data. Third-party services used by the website may also use cookies or similar technologies according to their own privacy policies."
        />

        <Section
          title="Third-Party Services"
          text="Avelyn may rely on trusted third-party services for features such as authentication, payment processing, hosting, or other website functionality. These services may process information according to their own privacy policies."
        />

        <Section
          title="Data Protection"
          text="We take reasonable measures to protect information associated with your use of Avelyn. However, no method of transmitting or storing information online can be guaranteed to be completely secure."
        />

        <Section
          title="Your Rights"
          text="Depending on your location and applicable laws, you may have rights to access, correct, or request deletion of your personal information. You may also contact us with questions about how your information is handled."
        />

        <Section
          title="Data Retention"
          text="We retain information only for as long as reasonably necessary to provide our services, maintain accounts, comply with applicable obligations, or resolve disputes."
        />

        <Section
          title="Policy Updates"
          text="We may update this Privacy Policy from time to time. Any changes will be published on this page together with the updated date."
        />

        <Section
          title="Contact Us"
          text="If you have questions about this Privacy Policy or how your information is handled, please contact us through our Contact page."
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
