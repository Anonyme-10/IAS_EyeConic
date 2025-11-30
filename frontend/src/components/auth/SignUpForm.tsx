import React, { useState } from "react";
import {
  registerUser,
  type ApiError,
  type RegisterData,
} from "../../services/auth";

interface SignUpFormProps {
  onSuccess?: () => void;
}

interface SignUpFormData extends RegisterData {
  confirmPassword: string;
}

/**
 * SignUpForm - Modern sign-up form with validation and eye-themed styling
 * Features: Animated inputs, password confirmation, loading states, error handling
 */
export default function SignUpForm({ onSuccess }: SignUpFormProps) {
  const [formData, setFormData] = useState<SignUpFormData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Partial<SignUpFormData>>({});
  const [apiError, setApiError] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // Password strength indicator
  const getPasswordStrength = (
    password: string
  ): { strength: number; label: string; color: string } => {
    if (!password) return { strength: 0, label: "", color: "" };

    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;

    if (strength <= 2) return { strength, label: "Weak", color: "bg-red-500" };
    if (strength <= 3)
      return { strength, label: "Medium", color: "bg-yellow-500" };
    return { strength, label: "Strong", color: "bg-eyeconic-primary" };
  };

  const passwordStrength = getPasswordStrength(formData.password);

  // Form validation
  const validateForm = (): boolean => {
    const newErrors: Partial<SignUpFormData> = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    // Email validation
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name as keyof SignUpFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    // Clear API error
    if (apiError) setApiError("");
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError("");

    if (!validateForm()) return;

    setIsLoading(true);

    let signupSuccess = false;

    try {
      const registerData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      };
      const response = await registerUser(registerData);

      if (response.success) {
        signupSuccess = true;
        if (onSuccess) {
          onSuccess();
        }
      } else {
        setApiError("Registration failed. Please try again.");
      }
    } catch (error) {
      const err = error as ApiError;
      setApiError(err.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }

    // Redirect to dashboard if signup was successful and no onSuccess callback is provided
    if (signupSuccess && !onSuccess) {
      window.location.href = "/dashboard";
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* API Error Message */}
      {apiError && (
        <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-3 animate-pulse">
          <p className="text-red-400 text-sm">{apiError}</p>
        </div>
      )}

      {/* Name Field */}
      <div className="relative">
        <label
          htmlFor="name"
          className={`absolute left-4 transition-all duration-200 pointer-events-none ${
            focusedField === "name" || formData.name
              ? "-top-2 text-xs bg-eyeconic-dark px-2 text-eyeconic-primary"
              : "top-3.5 text-sm text-gray-400"
          }`}
        >
          Full Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          onFocus={() => setFocusedField("name")}
          onBlur={() => setFocusedField(null)}
          className={`w-full px-4 py-3.5 bg-eyeconic-dark/50 border rounded-lg text-white placeholder-transparent focus:outline-none focus:ring-2 transition-all duration-200 ${
            errors.name
              ? "border-red-500 focus:ring-red-500/50"
              : "border-eyeconic-primary/30 focus:border-eyeconic-primary focus:ring-eyeconic-primary/30"
          }`}
          disabled={isLoading}
        />
        {errors.name && (
          <p className="mt-1 text-xs text-red-400">{errors.name}</p>
        )}
      </div>

      {/* Email Field */}
      <div className="relative">
        <label
          htmlFor="email"
          className={`absolute left-4 transition-all duration-200 pointer-events-none ${
            focusedField === "email" || formData.email
              ? "-top-2 text-xs bg-eyeconic-dark px-2 text-eyeconic-primary"
              : "top-3.5 text-sm text-gray-400"
          }`}
        >
          Email Address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          onFocus={() => setFocusedField("email")}
          onBlur={() => setFocusedField(null)}
          className={`w-full px-4 py-3.5 bg-eyeconic-dark/50 border rounded-lg text-white placeholder-transparent focus:outline-none focus:ring-2 transition-all duration-200 ${
            errors.email
              ? "border-red-500 focus:ring-red-500/50"
              : "border-eyeconic-primary/30 focus:border-eyeconic-primary focus:ring-eyeconic-primary/30"
          }`}
          disabled={isLoading}
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-400">{errors.email}</p>
        )}
      </div>

      {/* Password Field */}
      <div className="relative">
        <label
          htmlFor="password"
          className={`absolute left-4 transition-all duration-200 pointer-events-none ${
            focusedField === "password" || formData.password
              ? "-top-2 text-xs bg-eyeconic-dark px-2 text-eyeconic-primary"
              : "top-3.5 text-sm text-gray-400"
          }`}
        >
          Password
        </label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          onFocus={() => setFocusedField("password")}
          onBlur={() => setFocusedField(null)}
          className={`w-full px-4 py-3.5 bg-eyeconic-dark/50 border rounded-lg text-white placeholder-transparent focus:outline-none focus:ring-2 transition-all duration-200 ${
            errors.password
              ? "border-red-500 focus:ring-red-500/50"
              : "border-eyeconic-primary/30 focus:border-eyeconic-primary focus:ring-eyeconic-primary/30"
          }`}
          disabled={isLoading}
        />
        {/* Password strength indicator */}
        {formData.password && (
          <div className="mt-2">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-400">Password strength:</span>
              <span
                className={`text-xs font-medium ${
                  passwordStrength.label === "Weak"
                    ? "text-red-400"
                    : passwordStrength.label === "Medium"
                    ? "text-yellow-400"
                    : "text-eyeconic-primary"
                }`}
              >
                {passwordStrength.label}
              </span>
            </div>
            <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${passwordStrength.color}`}
                style={{ width: `${(passwordStrength.strength / 5) * 100}%` }}
              />
            </div>
          </div>
        )}
        {errors.password && (
          <p className="mt-1 text-xs text-red-400">{errors.password}</p>
        )}
      </div>

      {/* Confirm Password Field */}
      <div className="relative">
        <label
          htmlFor="confirmPassword"
          className={`absolute left-4 transition-all duration-200 pointer-events-none ${
            focusedField === "confirmPassword" || formData.confirmPassword
              ? "-top-2 text-xs bg-eyeconic-dark px-2 text-eyeconic-primary"
              : "top-3.5 text-sm text-gray-400"
          }`}
        >
          Confirm Password
        </label>
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          onFocus={() => setFocusedField("confirmPassword")}
          onBlur={() => setFocusedField(null)}
          className={`w-full px-4 py-3.5 bg-eyeconic-dark/50 border rounded-lg text-white placeholder-transparent focus:outline-none focus:ring-2 transition-all duration-200 ${
            errors.confirmPassword
              ? "border-red-500 focus:ring-red-500/50"
              : "border-eyeconic-primary/30 focus:border-eyeconic-primary focus:ring-eyeconic-primary/30"
          }`}
          disabled={isLoading}
        />
        {errors.confirmPassword && (
          <p className="mt-1 text-xs text-red-400">{errors.confirmPassword}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-eyeconic-primary hover:bg-eyeconic-glow hover:shadow-[0_0_26px_rgba(0,255,136,0.75)] text-black font-bold py-3.5 rounded-lg transition-all duration-300 transform hover:scale-[1.02] hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
      >
        {isLoading ? (
          <span className="flex items-center justify-center">
            <svg
              className="animate-spin -ml-1 mr-3 h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Creating account...
          </span>
        ) : (
          "Create Account"
        )}
      </button>

      {/* Sign In Link */}
      <div className="text-center pt-4 border-t border-eyeconic-primary/10">
        <p className="text-gray-400 text-sm">
          Already have an account?{" "}
          <a
            href="/auth/signin"
            className="text-eyeconic-primary hover:text-eyeconic-glow font-medium transition-colors duration-200"
          >
            Sign In
          </a>
        </p>
      </div>
    </form>
  );
}
