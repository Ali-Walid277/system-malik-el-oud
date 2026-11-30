import { TrendingUp, ShoppingBag, Package, Users } from "lucide-react";
import Card from "../../../components/ui/Card";
import StatsCard from "../components/StatsCard";
import SalesChart from "../components/SalesChart";

function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary">لوحة التحكم</h1>
        <p className="mt-1 text-sm text-text-secondary">
          نظرة عامة على أداء المتجر
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard title="إجمالي المبيعات" icon={TrendingUp} />
        <StatsCard title="عدد الطلبات" icon={ShoppingBag} />
        <StatsCard title="المنتجات" icon={Package} />
        <StatsCard title="الموظفون" icon={Users} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <SalesChart title="تحليل المبيعات" />
        <SalesChart title="حركة المبيعات" />
      </div>

      {/* Recent Sales */}
      <Card title="آخر المبيعات">
        <div className="flex min-h-48 items-center justify-center text-sm text-text-muted">
          لا توجد بيانات لعرضها حاليًا
        </div>
      </Card>
    </div>
  );
}

export default Dashboard;
