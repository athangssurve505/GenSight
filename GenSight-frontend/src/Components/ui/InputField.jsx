import { useState } from "react";
import Icon from "./Icons";

export default function InputField({
  label,
  name,
  type = "text",
  placeholder = "",
  error,
  className = "",
  inputClassName = "",
  labelClassName = "",
  ...rest
}) {
  const isPassword = type === "password";
  const [showPassword, setShowPassword] = useState(false);

  const inputType = isPassword
    ? showPassword
      ? "text"
      : "password"
    : type;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={name}
          className={`text-sm font-medium text-slate-300 tracking-wide ${labelClassName}`}
        >
          {label}
        </label>
      )}

      <div className="relative w-full">
        <input
          id={name}
          name={name}
          type={inputType}
          placeholder={placeholder}
          className={`w-full
            px-3 py-2.5 rounded-md outline-none transition
            text-white placeholder-slate-400 border
            bg-slate-700 focus:bg-slate-700
            appearance-none
            ${isPassword ? "pr-10" : ""}
            ${
              error
                ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-400/40"
                : "border-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40"
            }
            ${inputClassName}
          `}
          {...rest}
        />

        {/* Eye icon */}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((p) => !p)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition"
            tabIndex={-1}
          >
            <Icon name={showPassword ? "RiEyeLine" : "RiEyeOffLine"} className="w-4 h-4" />
          </button>
        )}
      </div>

      {error && (
        <p className="text-xs text-red-400 mt-1">{error.message}</p>
      )}
    </div>
  );
}
