import { useEffect } from "react";
import AuthLayout from "../../components/auth/AuthLayout";

export default function AuthSuccess() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    if (token) {
      localStorage.setItem("eyeconic_access_token", token);
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1500);
    } else {
      setTimeout(() => {
        window.location.href = "/auth/signin";
      }, 2000);
    }
  }, []);
  return (
    <AuthLayout title="Google Sign-In" subtitle="Finalizing authentication">
      <div className="text-center space-y-4">
        <div className="text-eyeconic-primary text-xl">Authenticating...</div>
        <p className="text-gray-400 text-sm">
          Please wait while we prepare your dashboard.
        </p>
        <svg
          className="animate-spin h-8 w-8 mx-auto text-eyeconic-primary"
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
      </div>
    </AuthLayout>
  );
}
