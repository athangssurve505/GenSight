import { useState } from "react";
import LoginForm from "../Components/auth/LoginForm";
import RegisterForm from "../Components/auth/RegisterForm";
import AuthLayout from "../Layouts/AuthLayout";

export default function Auth() {
  const [mode, setMode] = useState("login"); // login | register

  console.log(mode)

  return (
    <AuthLayout
      title={mode === "login" ? "Welcome Back" : "Create Account"}
      subtitle={
        mode === "login"
          ? "Login to continue to GenSight"
          : "Register to get started with GenSight"
      }
    >
      {mode === "login" ? (
        <LoginForm onSwitch={() => setMode("register")} />
      ) : (
        <RegisterForm onSwitch={() => setMode("login")} />
      )}
    </AuthLayout>
  );
}
