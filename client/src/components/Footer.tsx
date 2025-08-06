import { Box, Container, Typography, Link, IconButton } from "@mui/material";
import { Facebook, Twitter, LinkedIn, Instagram } from "@mui/icons-material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        background: "linear-gradient(135deg, #6A1B9A, #8E24AA)",
        color: "white",
        pt: 6,
        pb: 3,
        mt: 0,
      }}
    >
      <Container maxWidth="lg">
        
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 4,
          }}
        >
          
          <Box sx={{ flex: 1, minWidth: "200px" }}>
            <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
              Tasky
            </Typography>
            <Typography variant="body2" sx={{ lineHeight: 1.6, opacity: 0.9 }}>
              Tasky is your smart task management solution to organize work,
              boost productivity, and achieve your goals faster.
            </Typography>
          </Box>

          
          <Box sx={{ flex: 1, minWidth: "150px" }}>
            <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 2 }}>
              Quick Links
            </Typography>
            <Link
              href="#"
              underline="none"
              sx={{
                display: "block",
                color: "white",
                opacity: 0.9,
                mb: 1,
                "&:hover": { opacity: 1, textDecoration: "underline" },
              }}
            >
              Home
            </Link>
            <Link
              href="#"
              underline="none"
              sx={{
                display: "block",
                color: "white",
                opacity: 0.9,
                mb: 1,
                "&:hover": { opacity: 1, textDecoration: "underline" },
              }}
            >
              Features
            </Link>
            <Link
              href="#"
              underline="none"
              sx={{
                display: "block",
                color: "white",
                opacity: 0.9,
                mb: 1,
                "&:hover": { opacity: 1, textDecoration: "underline" },
              }}
            >
              Pricing
            </Link>
            <Link
              href="#"
              underline="none"
              sx={{
                display: "block",
                color: "white",
                opacity: 0.9,
                mb: 1,
                "&:hover": { opacity: 1, textDecoration: "underline" },
              }}
            >
              Contact
            </Link>
          </Box>

          
          <Box sx={{ flex: 1, minWidth: "150px" }}>
            <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 2 }}>
              Resources
            </Typography>
            <Link
              href="#"
              underline="none"
              sx={{
                display: "block",
                color: "white",
                opacity: 0.9,
                mb: 1,
                "&:hover": { opacity: 1, textDecoration: "underline" },
              }}
            >
              Blog
            </Link>
            <Link
              href="#"
              underline="none"
              sx={{
                display: "block",
                color: "white",
                opacity: 0.9,
                mb: 1,
                "&:hover": { opacity: 1, textDecoration: "underline" },
              }}
            >
              Help Center
            </Link>
            <Link
              href="#"
              underline="none"
              sx={{
                display: "block",
                color: "white",
                opacity: 0.9,
                mb: 1,
                "&:hover": { opacity: 1, textDecoration: "underline" },
              }}
            >
              Guides
            </Link>
            <Link
              href="#"
              underline="none"
              sx={{
                display: "block",
                color: "white",
                opacity: 0.9,
                mb: 1,
                "&:hover": { opacity: 1, textDecoration: "underline" },
              }}
            >
              Privacy Policy
            </Link>
          </Box>

          
          <Box sx={{ flex: 1, minWidth: "200px" }}>
            <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 2 }}>
              Follow Us
            </Typography>
            <Box>
              <IconButton
                href="#"
                sx={{
                  color: "white",
                  mr: 1,
                  "&:hover": { transform: "scale(1.1)", transition: "0.3s" },
                }}
              >
                <Facebook />
              </IconButton>
              <IconButton
                href="#"
                sx={{
                  color: "white",
                  mr: 1,
                  "&:hover": { transform: "scale(1.1)", transition: "0.3s" },
                }}
              >
                <Twitter />
              </IconButton>
              <IconButton
                href="#"
                sx={{
                  color: "white",
                  mr: 1,
                  "&:hover": { transform: "scale(1.1)", transition: "0.3s" },
                }}
              >
                <LinkedIn />
              </IconButton>
              <IconButton
                href="#"
                sx={{
                  color: "white",
                  mr: 1,
                  "&:hover": { transform: "scale(1.1)", transition: "0.3s" },
                }}
              >
                <Instagram />
              </IconButton>
            </Box>
          </Box>
        </Box>

        
        <Box
          sx={{
            textAlign: "center",
            borderTop: "1px solid rgba(255,255,255,0.2)",
            mt: 4,
            pt: 2,
            fontSize: "0.9rem",
            opacity: 0.8,
          }}
        >
          © {new Date().getFullYear()} Tasky ,built with &hearts; by John Kimani
        </Box>
      </Container>
    </Box>
  );
}
