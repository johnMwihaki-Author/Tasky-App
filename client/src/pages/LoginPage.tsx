import { Box} from "@mui/material";
import { LoginForm } from "../components/LoginForm";

export default function LoginPage() {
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

      <LoginForm />
    </Box>
  );
}
