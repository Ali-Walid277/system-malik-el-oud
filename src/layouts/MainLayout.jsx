import { useState } from "react";
import { Outlet } from "react-router-dom";
import { X } from "lucide-react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      {isSidebarOpen && (
        <div className="hidden md:block">
          <Sidebar />
        </div>
      )}

      {/* Mobile Sidebar */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsMobileSidebarOpen(false)}
          />

          {/* Sidebar Content */}
          <div className="absolute inset-y-0 right-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsMobileSidebarOpen(false)}
                className="absolute left-3 top-3 z-10 rounded-lg bg-surface p-2 text-text-primary"
                aria-label="إغلاق القائمة"
              >
                <X size={20} />
              </button>

              <Sidebar onNavigate={() => setIsMobileSidebarOpen(false)} />
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar
          onMenuClick={() => setIsSidebarOpen((prev) => !prev)}
          onMobileMenuClick={() => setIsMobileSidebarOpen(true)}
        />

        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
