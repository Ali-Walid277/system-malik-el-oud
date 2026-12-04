import { forwardRef, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const Input = forwardRef(function Input(
  { label, error, helperText, type = "text", id, className = "", ...props },
  ref,
) {
  const [showPassword, setShowPassword] = useState(false);

  const inputId = id || props.name;

  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <div className="flex w-full flex-col gap-2">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-semibold text-text-primary"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          type={inputType}
          className={`
            w-full rounded-lg border bg-surface px-4 py-3
            text-text-primary outline-none transition-all
            placeholder:text-text-muted
            focus:border-primary focus:ring-2 focus:ring-primary/20
            disabled:cursor-not-allowed disabled:opacity-50
            ${isPassword ? "pe-12" : ""}
            ${error ? "border-danger focus:border-danger focus:ring-danger/20" : "border-border"}
            ${className}
          `}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute inset-y-0 inset-e-3 flex items-center text-text-secondary transition-colors hover:text-primary"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        )}
      </div>

      {error && <p className="text-sm text-danger">{error}</p>}

      {!error && helperText && (
        <p className="text-sm text-text-secondary">{helperText}</p>
      )}
    </div>
  );
});

export default Input;
