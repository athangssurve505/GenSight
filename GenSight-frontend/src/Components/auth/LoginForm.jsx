import { useForm } from "react-hook-form";
import InputField from "../ui/InputField";
import Button from "../ui/Button";
import { useState } from "react";
import { authAPI } from "../../services/api";

export default function LoginForm({ onSwitch, onLoginSuccess }) {
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    setError("");
    try {
      const result = await authAPI.login(data.email, data.password);
      console.log("Login successful, result:", result);
      if (onLoginSuccess) {
        console.log("Calling onLoginSuccess callback...");
        onLoginSuccess();
      } else {
        console.warn("onLoginSuccess callback not provided");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError(err.message || "Login failed. Please try again.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full space-y-5"
    >
      {/* Email */}
      <InputField
        label="Email"
        type="email"
        placeholder="you@example.com"
        error={errors.email}
        inputClassName="bg-gray-50 "
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: /^\S+@\S+$/i,
            message: "Invalid email address",
          },
        })}
      />

      {/* Password */}
      <InputField
        label="Password"
        type="password"
        placeholder="••••••••"
        error={errors.password}
        inputClassName="bg-gray-50 "
        {...register("password", {
          required: "Password is required",
          minLength: {
            value: 6,
            message: "Password must be at least 6 characters",
          },
        })}
      />

      {/* Submit */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-2.5 text-sm font-semibold rounded-lg bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md disabled:opacity-50"
      >
        {isSubmitting ? "Logging in..." : "Login"}
      </Button>

      {error && <p className="text-red-400 text-sm text-center">{error}</p>}

      {/* Extra links */}
      <div className="flex items-center justify-end text-sm text-gray-500 ">

        <span>
          New here?{" "}
          <p
            className="text-blue-600 hover:underline font-medium inline"
            onClick={onSwitch}
          >
            Create account
          </p>
        </span>
      </div>
    </form>
  );
}
