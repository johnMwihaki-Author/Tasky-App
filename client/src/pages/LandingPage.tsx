import { ArrowForward, ExpandMore } from "@mui/icons-material";
import { Box, Button, Typography, Stack } from "@mui/material";

export default function LandingPage() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexDirection: { xs: "column", md: "row" },
        maxWidth: "xl",
        mx:"auto",
        minHeight:"10%",
        gap: 4,
        background: "linear-gradient(135deg, #F3E5F5, #E1BEE7)",
      }}
    >
    
      <Stack spacing={3} sx={{flex:1 }}>
        <Typography
          variant="h2"
          sx={{
            fontWeight: "bold",
            color: "primary.main",
            lineHeight: 1.2,
            fontSize:"6rem",
            animation: `fadeInUp 0.8s ease-out forwards`,
            "@keyframes fadeInUp": {
              "0%": { opacity: 0, transform: "translateY(30px)" },
              "100%": { opacity: 1, transform: "translateY(0)" },
            },
          }}
        >
          Work Smart <br /> with Tasky
        </Typography>

        <Typography
          variant="h6"
          color="text.secondary"
          sx={{
            animation: `fadeInUp 1s ease-out forwards`,
            animationDelay: "0.2s",
            opacity: 0,
            "@keyframes fadeInUp": {
              "0%": { opacity: 0, transform: "translateY(30px)" },
              "100%": { opacity: 1, transform: "translateY(0)" },
            },
          }}
        >
          Organize your work, boost productivity, and track your progress with
          our modern task manager app.
        </Typography>

        <Stack
          direction="row"
          spacing={2}
          sx={{
            animation: `fadeInUp 1.2s ease-out forwards`,
            animationDelay: "0.4s",
            opacity: 0,
            "@keyframes fadeInUp": {
              "0%": { opacity: 0, transform: "translateY(30px)" },
              "100%": { opacity: 1, transform: "translateY(0)" },
            },
          }}
        >
          <Button
            variant="contained"
            color="primary"
            size="large"
            endIcon={<ArrowForward />}
            sx={{
              px: 4,
              borderRadius: "25px",
              textTransform: "none",
              fontSize: "1.1rem",
              boxShadow: "0px 4px 20px rgba(106,27,154,0.3)",
              "&:hover": {
                transform: "scale(1.05)",
                transition: "transform 0.3s ease",
              },
            }}
          >
            Get Started
          </Button>
          <Button
            variant="outlined"
            color="secondary"
            size="large"
            sx={{
              px: 4,
              borderRadius: "25px",
              textTransform: "none",
              fontSize: "1.1rem",
              "&:hover": {
                transform: "scale(1.05)",
                transition: "transform 0.3s ease",
              },
            }}
            startIcon={<ExpandMore />}
          >
            Explore More
          </Button>
        </Stack>
      </Stack>

   
       
        <Box
          component="img"
          src="./heroside.png"
          alt="Task Manager"
          sx={{
            width: { xs: "100%", md: "600px" },
            minHeight:"50vh",
            borderRadius: "20px",
            animation: `fadeInUp 1.4s ease-out forwards`,
            animationDelay: "0.6s",
            opacity: 0,
            zIndex: 1,
            "@keyframes fadeInUp": {
              "0%": { opacity: 0, transform: "translateY(30px)" },
              "100%": { opacity: 1, transform: "translateY(0)" },
            },
          }}
        />
      
    </Box>
  );
}
