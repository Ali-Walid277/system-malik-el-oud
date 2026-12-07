import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Boxes,
  Receipt,
  Users,
  Clock,
  Building2,
  Truck,
  Wallet,
  BarChart3,
  Settings,
  BuildingComplex,
} from "lucide-react";

const navigation = [
  {
    title: "الرئيسية",
    items: [
      { name: "لوحة التحكم", path: "/dashboard", icon: LayoutDashboard },
      { name: "نقطة البيع", path: "/pos", icon: ShoppingCart },
    ],
  },
  {
    title: "إدارة المتجر",
    items: [
      { name: "المنتجات", path: "/products", icon: Package },
      { name: "المخزون", path: "/inventory", icon: Boxes },
      { name: "المبيعات", path: "/sales", icon: Receipt },
      { name: "الموردون", path: "/suppliers", icon: Truck },
      { name: "الشركات", path: "/companies", icon: BuildingComplex },
    ],
  },
  {
    title: "إدارة الموظفين",
    items: [
      { name: "الموظفون", path: "/employees", icon: Users },
      { name: "الحضور والانصراف", path: "/attendance", icon: Clock },
    ],
  },
  {
    title: "الإدارة والتقارير",
    items: [
      { name: "الفروع", path: "/branches", icon: Building2 },
      { name: "المصروفات", path: "/expenses", icon: Wallet },
      { name: "التقارير", path: "/reports", icon: BarChart3 },
      { name: "الإعدادات", path: "/settings", icon: Settings },
    ],
  },
];

function Sidebar({ onNavigate }) {
  return (
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 self-start flex-col border-l border-border bg-surface">
      {" "}
      <div className="border-b border-border px-6 py-6">
        <h1 className="text-2xl font-bold tracking-wide text-primary">
          MALIK EL OUD
        </h1>
        <p className="mt-1 text-xs text-text-secondary">نظام إدارة المتجر</p>
      </div>
      <nav className="flex-1 space-y-6 overflow-y-auto p-4">
        {navigation.map((group) => (
          <div key={group.title}>
            <h2 className="mb-3 px-3 text-xs font-bold text-text-muted">
              {group.title}
            </h2>

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => onNavigate?.()}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-text-secondary hover:bg-surface-secondary hover:text-text-primary"
                      }`
                    }
                  >
                    <Icon size={19} />
                    <span>{item.name}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
      <div className="border-t border-border p-4">
        <p className="text-center text-xs text-text-muted">
          MALIK EL OUD © {new Date().getFullYear()}
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
