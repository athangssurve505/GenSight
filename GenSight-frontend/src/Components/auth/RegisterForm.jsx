
import InputField from "../ui/InputField";
import Button from "../ui/Button"
import { useForm } from "react-hook-form";
import { useState } from "react";
import { authAPI } from "../../services/api";

export default function RegisterForm({onSwitch}) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setError("");
    setLoading(true);
    try {
      await authAPI.register(data.name, data.email, data.password, data.confirmPassword);
      onSwitch(); // Switch to login form after successful registration
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-md space-y-5"
    >
      

      <InputField
        label="Full Name"
        name="name"
        placeholder="Enter your full name"
        error={errors.name}
        {...register("name", { required: "Name is required" })}
      />

      <InputField
        label="Email"
        name="email"
        type="email"
        placeholder="Enter your email"
        error={errors.email}
        {...register("email", { required: "Email is required" })}
      />

      <InputField
        label="Password"
        name="password"
        type="password"
        placeholder="Create a password"
        error={errors.password}
        {...register("password", {
          required: "Password is required",
          minLength: {
            value: 6,
            message: "Minimum 6 characters",
          },
        })}
      />

      <InputField
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        placeholder="Confirm password"
        error={errors.confirmPassword}
        {...register("confirmPassword", {
          required: "Please confirm password",
        })}
      />

      <Button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 rounded-md bg-blue-600 hover:bg-blue-700 transition text-white font-medium disabled:opacity-50"
      >
        {loading ? "Registering..." : "Register"}
      </Button>

      {error && <p className="text-red-400 text-sm text-center">{error}</p>}

      <p className="text-center text-sm text-slate-400">
        Already have an account?{" "}
        <span className="text-blue-400 cursor-pointer hover:underline" onClick={onSwitch}>
          Login
        </span>
      </p>
    </form>
  );
}
