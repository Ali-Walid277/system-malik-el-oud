import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, Phone, LoaderCircle } from "lucide-react";

import { loginUser } from "../services/authService";
import useAuthStore from "../../../store/useAuthStore";

function Login() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setIsLoading(true);

    try {
      const data = await loginUser({
        phone: phone.trim(),
        password,
      });

      if (!data.accessToken || !data.user) {
        throw new Error("استجابة تسجيل الدخول غير مكتملة");
      }

      setAuth(data.accessToken, data.user, rememberMe);

      navigate("/dashboard", { replace: true });
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "حدث خطأ أثناء تسجيل الدخول";

      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-border bg-surface shadow-card lg:grid-cols-2">
        {/* Brand Section */}
        <div className="relative hidden flex-col items-center justify-center overflow-hidden bg-[#171717] p-12 text-center lg:flex">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

          <div className="relative z-10">
            <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#c5a15b]/40">
              <img
                src="logo malik eloud.jpeg"
                alt="logo"
                className="rounded-2xl"
              />
            </div>

            <h1 className="text-3xl font-bold tracking-widest text-white">
              MALIK EL OUD
            </h1>

            <div className="mx-auto my-5 h-1 w-16 rounded-full bg-[#c5a15b]" />

            <p className="text-sm leading-7 text-gray-400">
              نظام إدارة متكامل لإدارة المنتجات والمبيعات والمخزون
              <br />
              وكل تفاصيل متجرك في مكان واحد.
            </p>
          </div>

          <p className="absolute bottom-8 text-xs text-gray-500">
            MALIK EL OUD Management System
          </p>
        </div>

        {/* Login Form */}
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">
          <div className="w-full max-w-md">
            {/* Mobile Brand */}
            <div className="mb-8 text-center lg:hidden">
              <h1 className="text-2xl font-bold tracking-widest text-primary">
                MALIK EL OUD
              </h1>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-text-primary">
                تسجيل الدخول
              </h2>

              <p className="mt-2 text-sm text-text-secondary">
                أدخل بيانات حسابك للمتابعة إلى النظام.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-medium text-text-primary"
                >
                  رقم التليفون
                </label>

                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted"
                  />

                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="01xxxxxxxxx"
                    autoComplete="tel"
                    required
                    className="w-full rounded-lg border border-border bg-background py-3 pe-4 ps-11 text-sm text-text-primary outline-none transition placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/10"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-text-primary"
                >
                  كلمة المرور
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="أدخل كلمة المرور"
                    autoComplete="current-password"
                    required
                    className="w-full rounded-lg border border-border bg-background py-3 pe-11 ps-11 text-sm text-text-primary outline-none transition placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted transition hover:text-primary"
                    aria-label={
                      showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
                    }
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <label className="flex cursor-pointer items-center gap-2 text-sm text-text-secondary">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                  className="h-4 w-4 accent-primary"
                />
                تذكرني
              </label>

              {/* Error Message */}
              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-500"
                >
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    جاري تسجيل الدخول...
                  </>
                ) : (
                  "تسجيل الدخول"
                )}
              </button>
            </form>

            <p className="mt-8 text-center text-xs text-text-muted">
              © {new Date().getFullYear()} MALIK EL OUD. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
