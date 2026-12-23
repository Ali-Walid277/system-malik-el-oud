import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import Login from "../features/auth/pages/Login";
import ProtectedRoute from "../features/auth/components/ProtectedRoute";

import Dashboard from "../features/dashboard/pages/Dashboard";
import Products from "../features/products/pages/Products";
import CompaniesPage from "../features/companies/pages/CompaniesPage";

function PlaceholderPage({ title }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-6 shadow-card">
      <h1 className="text-2xl font-bold text-text-primary">{title}</h1>
      <p className="mt-2 text-text-secondary">هذه الصفحة قيد التطوير</p>
    </div>
  );
}

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Authentication */}
        <Route path="/login" element={<Login />} />

        {/* Protected Application */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            <Route path="/dashboard" element={<Dashboard />} />
            <Route
              path="/pos"
              element={<PlaceholderPage title="نقطة البيع" />}
            />
            <Route path="/products" element={<Products />} />
            <Route
              path="/inventory"
              element={<PlaceholderPage title="المخزون" />}
            />
            <Route
              path="/sales"
              element={<PlaceholderPage title="المبيعات" />}
            />
            <Route
              path="/suppliers"
              element={<PlaceholderPage title="الموردون" />}
            />
            <Route path="/companies" element={<CompaniesPage />} />
            <Route
              path="/employees"
              element={<PlaceholderPage title="الموظفون" />}
            />
            <Route
              path="/attendance"
              element={<PlaceholderPage title="الحضور والانصراف" />}
            />
            <Route
              path="/branches"
              element={<PlaceholderPage title="الفروع" />}
            />
            <Route
              path="/expenses"
              element={<PlaceholderPage title="المصروفات" />}
            />
            <Route
              path="/reports"
              element={<PlaceholderPage title="التقارير" />}
            />
            <Route
              path="/settings"
              element={<PlaceholderPage title="الإعدادات" />}
            />
          </Route>
        </Route>

        {/* Not Found */}
        <Route
          path="*"
          element={<PlaceholderPage title="الصفحة غير موجودة" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
