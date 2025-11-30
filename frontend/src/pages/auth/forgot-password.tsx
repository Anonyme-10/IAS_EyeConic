import React from "react";
import AuthLayout from "../../components/auth/AuthLayout";
import { forgotPassword, type ApiError } from "../../services/auth";

export default function ForgotPasswordPage() {
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState("");
  const [apiError, setApiError] = React.useState("");
  const [successMsg, setSuccessMsg] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const validate = () => {
    if (!email) {
      setError("Email required");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Invalid email");
      return false;
    }
    setError("");
    return true;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError("");
    setSuccessMsg("");
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await forgotPassword(email);
      if (res.success) {
        setSuccessMsg("Code sent. Check your email.");
        setTimeout(() => {
          window.location.href = `/auth/reset-password?email=${encodeURIComponent(
            email
          )}`;
        }, 1200);
      }
    } catch (err) {
      const er = err as ApiError;
      setApiError(er.message || "Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Forgot Password" subtitle="Get a reset code">
      <form onSubmit={submit} className="space-y-4">
        {apiError && <div className="text-red-400 text-sm">{apiError}</div>}
        {successMsg && (
          <div className="text-eyeconic-primary text-sm">{successMsg}</div>
        )}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (apiError) setApiError("");
            if (error) setError("");
          }}
          className="w-full px-4 py-3 bg-eyeconic-dark/50 border border-eyeconic-primary/40 rounded-lg text-white focus:outline-none"
          disabled={loading}
        />
        {error && <p className="text-xs text-red-400">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-button-gradient text-eyeconic-dark font-semibold py-3 rounded-lg disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send Code"}
        </button>
        <div className="text-center text-xs text-gray-400">
          <a href="/auth/signin" className="text-eyeconic-primary">
            Back to Sign In
          </a>
        </div>
      </form>
    </AuthLayout>
  );
}
