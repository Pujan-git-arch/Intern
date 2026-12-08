import {
  useFormContext,
  useWatch,
} from "react-hook-form";

import type { LoginFormData } from "./LoginForm";

function UsernamePreview() {
  const { control } = useFormContext<LoginFormData>();

  const username = useWatch({
    control,
    name: "username",
  });

  return (
    <div>
      <strong>Username Preview:</strong>{" "}
      {username || "Nothing entered yet"}
    </div>
  );
}

export default UsernamePreview;