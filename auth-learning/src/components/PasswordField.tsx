
import { Controller, useFormContext } from "react-hook-form";
import { TextField } from "@mui/material";

import type { LoginFormData } from "./LoginForm";

function PasswordField() {
  const { control } = useFormContext<LoginFormData>();

  return (
    <Controller
      name="password"
      control={control}
      render={({ field, fieldState }) => (
        <TextField
          {...field}
          label="Password"
          type="password"
          error={!!fieldState.error}
          helperText={fieldState.error?.message}
          fullWidth
          sx={{ mt: 2 ,backgroundColor: "white"}}
        />
      )}
    />
  );
}

export default PasswordField;
