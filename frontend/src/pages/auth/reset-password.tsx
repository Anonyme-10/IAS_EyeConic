import React from "react";
import AuthLayout from "../../components/auth/AuthLayout";
import { resetPassword, type ApiError } from "../../services/auth";

export default function ResetPasswordPage() {
  const params = new URLSearchParams(window.location.search);
  const initialEmail = params.get("email") || "";
  const [email, setEmail] = React.useState(initialEmail);
  const [code, setCode] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [apiError, setApiError] = React.useState("");
  const [successMsg, setSuccessMsg] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!email) e.email = "Email required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Invalid email";
    if (!code) e.code = "Code required";
    else if (code.length !== 6) e.code = "Code must be 6 digits";
    if (!newPassword) e.newPassword = "Password required";
    else if (newPassword.length < 8) e.newPassword = "Min 8 chars";
    if (!confirmPassword) e.confirmPassword = "Confirm required";
    else if (newPassword !== confirmPassword)
      e.confirmPassword = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setApiError("");
    setSuccessMsg("");
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await resetPassword({ email, code, newPassword });
      if (res.success) {
        setSuccessMsg("Password updated. Redirecting to sign in...");
        setTimeout(() => {
          window.location.href = "/auth/signin";
        }, 1500);
      }
    } catch (err) {
      const er = err as ApiError;
      setApiError(er.message || "Reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Reset Password"
      subtitle="Enter your code and new password"
    >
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
            if (errors.email) setErrors((p) => ({ ...p, email: "" }));
          }}
          className="w-full px-4 py-3 bg-eyeconic-dark/50 border border-eyeconic-primary/40 rounded-lg text-white"
          disabled={loading}
        />
        {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
        <input
          type="text"
          placeholder="6-digit code"
          value={code}
          onChange={(e) => {
            setCode(e.target.value.replace(/\D/g, "").slice(0, 6));
            if (errors.code) setErrors((p) => ({ ...p, code: "" }));
          }}
          className="w-full px-4 py-3 bg-eyeconic-dark/50 border border-eyeconic-primary/40 rounded-lg text-white tracking-widest text-center"
          disabled={loading}
        />
        {errors.code && <p className="text-xs text-red-400">{errors.code}</p>}
        <input
          type="password"
          placeholder="New password"
          value={newPassword}
          onChange={(e) => {
            setNewPassword(e.target.value);
            if (errors.newPassword)
              setErrors((p) => ({ ...p, newPassword: "" }));
          }}
          className="w-full px-4 py-3 bg-eyeconic-dark/50 border border-eyeconic-primary/40 rounded-lg text-white"
          disabled={loading}
        />
        {errors.newPassword && (
          <p className="text-xs text-red-400">{errors.newPassword}</p>
        )}
        <input
          type="password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            if (errors.confirmPassword)
              setErrors((p) => ({ ...p, confirmPassword: "" }));
          }}
          className="w-full px-4 py-3 bg-eyeconic-dark/50 border border-eyeconic-primary/40 rounded-lg text-white"
          disabled={loading}
        />
        {errors.confirmPassword && (
          <p className="text-xs text-red-400">{errors.confirmPassword}</p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-button-gradient text-eyeconic-dark font-semibold py-3 rounded-lg disabled:opacity-50"
        >
          {loading ? "Resetting..." : "Reset Password"}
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
