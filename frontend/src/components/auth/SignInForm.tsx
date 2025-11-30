import React, { useState, useEffect } from "react";
import { loginUser, getAccessToken, type ApiError, type LoginData } from "../../services/auth";

interface SignInFormProps {
  onSuccess?: () => void;
}

/**
 * SignInForm - Modern sign-in form with validation and eye-themed styling
 * Features: Animated inputs, loading states, error handling, gradient button
 */
export default function SignInForm({ onSuccess }: SignInFormProps) {
  const [formData, setFormData] = useState<LoginData>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Partial<LoginData>>({});
  const [apiError, setApiError] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const hasCheckedAuth = React.useRef(false);

  // Check if user is already authenticated (skip if coming from dashboard)
  useEffect(() => {
    if (hasCheckedAuth.current) return;
    hasCheckedAuth.current = true;

    const checkExistingAuth = async () => {
      // Skip check if we just came from an auth failure (prevents redirect loop)
      const isFromAuthFailure = sessionStorage.getItem('auth_check_failed');
      if (isFromAuthFailure) {
        sessionStorage.removeItem('auth_check_failed');
        return;
      }

      // Validate token by calling the backend
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/auth/me`, {
          credentials: 'include',
          headers: {
            'Authorization': `Bearer ${getAccessToken() || ''}`
          }
        });
        if (response.ok) {
          // User is authenticated, redirect to dashboard
          window.location.href = '/dashboard';
        }
      } catch (error) {
        // Not authenticated, stay on login page
      }
    };
    
    checkExistingAuth();
  }, []);

  // Form validation
  const validateForm = (): boolean => {
    const newErrors: Partial<LoginData> = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name as keyof LoginData]) {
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

    try {
      const response = await loginUser(formData);

      if (response && (response.success || response.message)) {
        if (onSuccess) {
          onSuccess();
        } else {
          window.location.href = "/dashboard";
        }
      }
    } catch (error) {
      const err = error as ApiError;
      setApiError(err.message || "Login failed. Please try again.");
    } finally {
      setIsLoading(false);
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
        {errors.password && (
          <p className="mt-1 text-xs text-red-400">{errors.password}</p>
        )}
      </div>

      {/* Forgot Password Link */}
      <div className="flex justify-end">
        <a
          href="/auth/forgot-password"
          className="text-sm text-eyeconic-primary hover:text-eyeconic-glow transition-colors duration-200"
        >
          Forgot password?
        </a>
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
            Signing in...
          </span>
        ) : (
          "Sign In"
        )}
      </button>
      <button
        type="button"
        onClick={() =>
          window.open("http://localhost:3000/auth/google", "_self")
        }
        className="w-full flex items-center justify-center gap-2 border border-eyeconic-primary/40 rounded-lg py-3.5 text-sm font-medium text-white hover:bg-eyeconic-primary/10 transition-colors"
      >
        {/* Inline Google icon (simplified) */}
        <svg
          className="w-5 h-5"
          viewBox="0 0 488 512"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            fill="#EA4335"
            d="M130.4 243.8c-7.7 22.5-7.7 46.9 0 69.4L37.3 356.9c-30.4-60.6-30.4-132.2 0-192.8l93.1 79.7z"
          />
          <path
            fill="#FBBC05"
            d="M244 104.9c31.8-.5 63.1 11.2 87.4 32.5l81.7-81.7C372.8 15.3 309.4-6.3 244 0.2 146.3 1.2 56.9 57.4 18.4 150.1l112 92.9c15.2-46.5 58.1-78 104.5-78.1z"
          />
          <path
            fill="#34A853"
            d="M244 407.1c-46.4-.1-89.3-31.6-104.5-78.1l-112 92.9c38.5 92.7 127.9 148.9 225.6 149.9 65.4 6.5 128.8-15.1 169.1-55.5l-81.3-81.3c-24.6 21.7-56.4 33.6-89 33.1z"
          />
          <path
            fill="#4285F4"
            d="M480 208H252v96h128c-8.6 48.3-49.2 83.2-98 83.1-46.9 1.4-89.7-29.8-104.5-75.3l-112-92.9c-21.2 51.8-21.2 111.2 0 163 38.5 92.7 127.9 148.9 225.6 149.9 65.4 6.5 128.8-15.1 169.1-55.5 44.1-42.4 65.8-104.3 60.2-166.3 2.7-35.3-5.8-70.7-23.4-102z"
          />
        </svg>
        Continue with Google
      </button>

      {/* Sign Up Link */}
      <div className="text-center pt-4 border-t border-eyeconic-primary/10">
        <p className="text-gray-400 text-sm">
          Don't have an account?{" "}
          <a
            href="/auth/signup"
            className="text-eyeconic-primary hover:text-eyeconic-glow font-medium transition-colors duration-200"
          >
            Sign Up
          </a>
        </p>
      </div>
    </form>
  );
}
