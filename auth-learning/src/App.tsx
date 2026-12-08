import {
  Container,
  Box,
} from "@mui/material";

import LoginForm from "./components/LoginForm";

function App() {
  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          mt: 10,
          p: 4,
          boxShadow: 3,
          borderRadius: 2,
        }}
      >
        <LoginForm />
      </Box>
    </Container>
  );
}

export default App;
