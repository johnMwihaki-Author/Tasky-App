import { Box } from "@mui/material";
import RegisterForm from "../components/RegisterForm";

export default function RegisterPage() {
  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f5f5f5"
      px={2}
      
    >
      <RegisterForm />
    </Box>
  );
}
