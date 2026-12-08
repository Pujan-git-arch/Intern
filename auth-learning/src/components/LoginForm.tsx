
import { useState } from "react";
import {
  useForm,
  Controller,
  FormProvider,
} from "react-hook-form";

import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";

import {
  Box,
  Button,
  TextField,
  Typography,
  Alert,
} from "@mui/material";

import { login } from "../services/authService";
import UsernamePreview from "./UsernamePreview";
import UsernameField from "./UsernameField";
import PasswordField from "./PasswordField";

// 1. Yup validation schema
const loginSchema = yup.object({
  username: yup
    .string()
    .required("Username is required"),

  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

// 2. Form data type
 export type LoginFormData = yup.InferType<typeof loginSchema>;

function LoginForm() {
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const methods = useForm<LoginFormData>({
  resolver: yupResolver(loginSchema),
  defaultValues: {
    username: "",
    password: "",
  },
  mode: "onTouched",
});

  // 3. Initialize RHF
  const {
    control,
    handleSubmit,
    setValue,
    getValues,
    reset,
  } = methods;

  const handleCheckValues = () => {
    const values = getValues();

    console.log(values);
    };

  // 4. Submit handler
  const onSubmit = async (data: LoginFormData) => {
    try {
      setLoading(true);
      setApiError("");

      const response = await login({
        username: data.username,
        password: data.password,
        expiresInMins: 1,
      });

      console.log("Login successful!");
      console.log("User:", response.username);

    } catch (error) {
      if (axios.isAxiosError(error)) {
        setApiError(
          error.response?.data?.message ?? error.message
        );
      } else {
        setApiError("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  };

  

  return (

    <FormProvider {...methods}>
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        
      }}
    >
      <Typography variant="h5" align="center">
        Login
      </Typography>

      {apiError && (
        <Alert severity="error">
          {apiError}
        </Alert>
      )}

      {/* Username field */}

      <UsernameField  />


      <UsernamePreview  />

      {/* Password field */}
    <PasswordField  />

      <Button
            type="button"
            variant="outlined"
            onClick={() => {
                setValue("username", "emilys");
                setValue("password", "emilyspass");
            }}
            >
            Fill Demo Credentials
        </Button>

        <Button
            type="button"
            variant="outlined"
            onClick={handleCheckValues}
            >
            Check Form Values
        </Button>

        <Button
            type="button"
            variant="outlined"
            color="secondary"
            onClick={() => reset()}
            >
            Reset Form
        </Button>

      <Button
        type="submit"
        variant="contained"
        disabled={loading}
      >
        {loading ? "Logging in..." : "Login"}
      </Button>
    </Box>
    </FormProvider>
  );
}

export default LoginForm;
