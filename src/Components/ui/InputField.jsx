

export default function  InputField  ({
  label,
  name,
  type = "text",
  register,
  rules = {},
  error,
  placeholder = "",
  className = "",
  inputClassName = "",
  labelClassName = "",
  ...rest
})  {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <label
          htmlFor={name}
          className={`text-sm font-medium text-gray-700 ${labelClassName}`}
        >
          {label}
        </label>
      )}

      <input
        id={name}
        type={type}
        placeholder={placeholder}
        {...register(name, rules)}
        className={`px-3 py-2 border rounded-md outline-none transition
          ${
            error
              ? "border-red-500 focus:ring-2 focus:ring-red-400"
              : "border-gray-300 focus:ring-2 focus:ring-blue-400"
          }
          ${inputClassName}`}
        {...rest}
      />

      {error && (
        <p className="text-xs text-red-500 mt-1">{error.message}</p>
      )}
    </div>
  );
};


