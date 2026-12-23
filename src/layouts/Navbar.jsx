import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Menu, Moon, Sun, Languages, Bell, User, LogOut } from "lucide-react";

import useTheme from "../context/useTheme";
import useAuthStore from "../store/useAuthStore";

function Navbar({ onMenuClick, onMobileMenuClick }) {
  const { theme, toggleTheme } = useTheme();
  const { i18n } = useTranslation();
  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const isArabic = i18n.language === "ar";

  function toggleLanguage() {
    i18n.changeLanguage(isArabic ? "en" : "ar");
  }

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <header className="flex h-20 items-center justify-between border-b border-border bg-surface px-4 md:px-6">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          className="hidden rounded-lg p-2 text-text-secondary transition-colors hover:bg-surface-secondary md:block"
          aria-label="إظهار أو إخفاء القائمة"
        >
          <Menu size={22} />
        </button>

        <button
          type="button"
          onClick={onMobileMenuClick}
          className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-surface-secondary md:hidden"
          aria-label="فتح القائمة"
        >
          <Menu size={22} />
        </button>

        <h2 className="text-base font-semibold text-text-primary md:text-lg">
          MALIK EL OUD
        </h2>
      </div>

      <div className="flex items-center gap-3 md:gap-3">
        <button
          type="button"
          onClick={toggleLanguage}
          className="flex items-center gap-2 rounded-lg p-2 text-sm text-text-secondary hover:bg-surface-secondary"
        >
          <Languages size={19} />
          <span className="hidden sm:inline">
            {isArabic ? "English" : "العربية"}
          </span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-lg p-2 text-text-secondary hover:bg-surface-secondary"
          aria-label="تغيير المظهر"
        >
          {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <button
          type="button"
          className="relative rounded-lg p-2 text-text-secondary hover:bg-surface-secondary"
          aria-label="الإشعارات"
        >
          <Bell size={20} />
          <span className="absolute inset-e-2 top-2 h-2 w-2 rounded-full bg-danger" />
        </button>

        <div className="flex items-center gap-2 border-s border-border ps-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
            <User size={19} />
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-text-primary">
              {user?.fullname || "المستخدم"}
            </p>
            <p className="text-xs text-text-secondary">
              {user?.role || "موظف"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg p-2 text-danger transition-colors hover:bg-danger/10"
          title={isArabic ? "تسجيل الخروج" : "Logout"}
          aria-label={isArabic ? "تسجيل الخروج" : "Logout"}
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
