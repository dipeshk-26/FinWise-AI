import { useEffect, useState, type FormEvent } from "react";
import {
  Mail,
  Lock,
  Loader2,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Logo } from "@/components/Logo";
import { Disclaimer } from "@/components/Disclaimer";

type AuthMode = "login" | "signup" | "forgot" | "newPassword";

export function AuthScreen() {
  const { signIn, signUp, resetPassword, updatePassword, recoveryMode } =
    useAuth();

  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (recoveryMode) {
      setMode("newPassword");
      setError(null);
      setNotice(null);
    }
  }, [recoveryMode]);

  function changeMode(nextMode: AuthMode) {
    setMode(nextMode);
    setError(null);
    setNotice(null);
    setPassword("");
    setConfirmPassword("");
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError(null);
    setNotice(null);

    if (mode !== "newPassword" && !email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (mode === "forgot") {
      setBusy(true);
      const { error } = await resetPassword(email.trim());
      setBusy(false);

      if (error) {
        setError(error);
      } else {
        setNotice(
          "Password reset link has been sent to your email. Please check your inbox."
        );
      }
      return;
    }

    if (mode === "newPassword") {
      if (!password || !confirmPassword) {
        setError("Please enter and confirm your new password.");
        return;
      }

      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      setBusy(true);
      const { error } = await updatePassword(password);
      setBusy(false);

      if (error) {
        setError(error);
      } else {
        setPassword("");
        setConfirmPassword("");
        setMode("login");
        setNotice(
          "Password updated successfully. Please sign in with your new password."
        );
      }
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    if (mode === "signup" && password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setBusy(true);
    const fn = mode === "login" ? signIn : signUp;
    const { error } = await fn(email.trim(), password);
    setBusy(false);

    if (error) {
      setError(error);
    } else if (mode === "signup") {
      setNotice(
        "Account created. Please check your email if confirmation is required."
      );
      setPassword("");
    }
  }

  const title =
    mode === "login"
      ? "Welcome back"
      : mode === "signup"
      ? "Start learning finance"
      : mode === "forgot"
      ? "Forgot password?"
      : "Set new password";

  const description =
    mode === "login"
      ? "Sign in to continue your finance learning journey."
      : mode === "signup"
      ? "Create an account to save your chats and learn at your pace."
      : mode === "forgot"
      ? "Enter your email and we'll send you a password reset link."
      : "Create a new password for your FinWise AI account.";

  return (
    <div className="min-h-screen bg-aurora flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fade-up">
        <div className="flex justify-center mb-6">
          <Logo size="lg" />
        </div>

        <div className="rounded-2xl border border-white/10 bg-ink-900/60 backdrop-blur-xl p-6 sm:p-8 shadow-glow">
          {(mode === "login" || mode === "signup") && (
            <div className="flex gap-1 p-1 rounded-xl bg-ink-850 mb-6">
              <button
                type="button"
                onClick={() => changeMode("login")}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  mode === "login"
                    ? "bg-brand-gradient text-white shadow-glow"
                    : "text-white/60 hover:text-white"
                }`}
              >
                Sign In
              </button>

              <button
                type="button"
                onClick={() => changeMode("signup")}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  mode === "signup"
                    ? "bg-brand-gradient text-white shadow-glow"
                    : "text-white/60 hover:text-white"
                }`}
              >
                Create Account
              </button>
            </div>
          )}

          <h2 className="font-display text-xl font-semibold text-white">
            {title}
          </h2>

          <p className="text-sm text-white/50 mt-1 mb-5">{description}</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode !== "newPassword" && (
              <div>
                <label className="block text-xs font-medium text-white/60 mb-1.5">
                  Email
                </label>

                <div className="relative">
                  <Mail
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg bg-ink-850 border border-white/10 pl-9 pr-3 py-2.5 text-sm text-white placeholder-white/30 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 outline-none transition"
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </div>
              </div>
            )}

            {(mode === "login" || mode === "signup") && (
              <div>
                <label className="block text-xs font-medium text-white/60 mb-1.5">
                  Password
                </label>

                <div className="relative">
                  <Lock
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
                  />

                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-lg bg-ink-850 border border-white/10 pl-9 pr-3 py-2.5 text-sm text-white placeholder-white/30 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 outline-none transition"
                    placeholder={
                      mode === "signup"
                        ? "At least 6 characters"
                        : "Enter your password"
                    }
                    autoComplete={
                      mode === "login" ? "current-password" : "new-password"
                    }
                  />
                </div>

                {mode === "login" && (
                  <div className="flex justify-end mt-2">
                    <button
                      type="button"
                      onClick={() => changeMode("forgot")}
                      style={{ color: "#38bdf8", fontSize: "13px" }}
                      className="font-medium"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}
              </div>
            )}

            {mode === "newPassword" && (
              <>
                <div>
                  <label className="block text-xs font-medium text-white/60 mb-1.5">
                    New Password
                  </label>

                  <div className="relative">
                    <Lock
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
                    />

                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-lg bg-ink-850 border border-white/10 pl-9 pr-3 py-2.5 text-sm text-white placeholder-white/30 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 outline-none transition"
                      placeholder="At least 6 characters"
                      autoComplete="new-password"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/60 mb-1.5">
                    Confirm New Password
                  </label>

                  <div className="relative">
                    <Lock
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
                    />

                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full rounded-lg bg-ink-850 border border-white/10 pl-9 pr-3 py-2.5 text-sm text-white placeholder-white/30 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 outline-none transition"
                      placeholder="Re-enter new password"
                      autoComplete="new-password"
                    />
                  </div>
                </div>
              </>
            )}

            {error && (
              <div className="flex items-start gap-2 rounded-lg border border-red-400/20 bg-red-400/5 px-3 py-2 text-xs text-red-300">
                <AlertCircle size={14} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {notice && (
              <div className="flex items-start gap-2 rounded-lg border border-green-400/20 bg-green-400/5 px-3 py-2 text-xs text-green-300">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0" />
                <span>{notice}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-brand-gradient py-2.5 text-sm font-semibold text-white shadow-glow hover:opacity-95 disabled:opacity-60 transition"
            >
              {busy ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <>
                  {mode === "login"
                    ? "Sign In"
                    : mode === "signup"
                    ? "Create Account"
                    : mode === "forgot"
                    ? "Send Reset Link"
                    : "Update Password"}

                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-white/40">
            {mode === "login" ? (
              <>
                New to FinWise AI?{" "}
                <button
                  type="button"
                  onClick={() => changeMode("signup")}
                  className="text-brand-400 hover:text-brand-300 font-medium"
                >
                  Create one
                </button>
              </>
            ) : mode === "signup" ? (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => changeMode("login")}
                  className="text-brand-400 hover:text-brand-300 font-medium"
                >
                  Sign in
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => changeMode("login")}
                className="text-brand-400 hover:text-brand-300 font-medium"
              >
                Back to Sign In
              </button>
            )}
          </p>
        </div>

        <div className="mt-4">
          <Disclaimer compact />
        </div>
      </div>
    </div>
  );
}