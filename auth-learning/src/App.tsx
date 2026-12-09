import { Container, Box, Typography } from "@mui/material";

import LoginForm from "./components/LoginForm";
import UsersTable from "./components/UsersTable";

function App() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 5, mb: 5 , flexDirection: "column", display: "flex" }}>
        <Typography variant="h4" gutterBottom>
          Authentication Practice
        </Typography>

        <Box sx={{ mb: 6, maxWidth: "100%" }}>
          <LoginForm />
        </Box>

        <Typography variant="h4" gutterBottom>
          Users Management
        </Typography>

        <UsersTable />
      </Box>
    </Container>
  );
}

export default App;