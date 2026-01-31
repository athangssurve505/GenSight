import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from "../Components/auth/LoginForm";
import RegisterForm from "../Components/auth/RegisterForm";
import AuthLayout from "../Layouts/AuthLayout";

export default function Auth() {
  const [mode, setMode] = useState("login"); // login | register
  const navigate = useNavigate();

  const handleLoginSuccess = () => {
    console.log("handleLoginSuccess called, navigating to /analysis");
    navigate("/analysis");
  };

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
        <LoginForm onSwitch={() => setMode("register")} onLoginSuccess={handleLoginSuccess} />
      ) : (
        <RegisterForm onSwitch={() => setMode("login")} />
      )}
    </AuthLayout>
  );
}
