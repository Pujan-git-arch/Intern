
import { useState } from "react";
import axios from "axios";
import { login } from "./services/authService";
import { getCurrentUser } from "./services/authService";

import {
    Box,
    Button,
    Container,
    Typography,
} from "@mui/material";


function App() {
    const [loading, setLoading] = useState(false);

    const handleLogin = async() => {
      try{
        setLoading(true);

        const data = await login(
          {
            username:"emilys",
            password:"emilyspass",
            expiresInMins: 1,
          },
        );
        console.log("Login successful!");
        console.log("User:", data.username)
      
      } catch (error) {
        if (axios.isAxiosError(error)){
          console.error(
            "Login failed:",
            error.response?.data ?? error.message
          )
        } else{
          console.error(error)
        }
      } finally {
        setLoading(false);
      }

    }

    return(
     <Container maxWidth="sm">
            <Box
                sx={{
                    mt: 10,
                    p: 4,
                    boxShadow: 3,
                    borderRadius: 2,
                    textAlign: "center",
                }}
            >
                <Typography variant="h4" gutterBottom>
                    Authentication Practice
                </Typography>

                <Typography sx={{ mb: 3 }}>
                    Test your first DummyJSON login request.
                </Typography>

                <Button
                    variant="contained"
                    onClick={handleLogin}
                    disabled={loading}
                >
                    {loading ? "Logging in..." : "Test Login"}
                </Button>

                <Button
                  variant="outlined"
                  onClick={async () => {
                      try {
                          const user = await getCurrentUser();
                          console.log("Current user:", user);
                      } catch (error) {
                          console.error("Failed to get user:", error);
                      }
                  }}
              >
                  Get Current User
              </Button>
            </Box>
        </Container>
    );
  }

export default App;

    

