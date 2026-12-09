
import { Controller, useFormContext } from "react-hook-form";
import { TextField } from "@mui/material";

import type { LoginFormData } from "./LoginForm";

function UsernameField() {
  const { control } = useFormContext<LoginFormData>();

  return (
    <Controller
      name="username"
      control={control}
      render={({ field, fieldState }) => (
        <TextField
          {...field}
          label="Username"
          error={!!fieldState.error}
          helperText={fieldState.error?.message}
          fullWidth
          sx={{ mt: 2, backgroundColor: "white" ,width: "maxwidth"}}
        />
      )}
    />
  );
}

export default UsernameField;
