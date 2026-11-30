import { Filter, RotateCcw } from "lucide-react";

function ProductFilters({
  categories,
  brands,
  filters,
  onFilterChange,
  onReset,
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-primary" />
          <h3 className="font-semibold text-text-primary">تصفية المنتجات</h3>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-2 text-sm text-text-secondary hover:text-primary"
        >
          <RotateCcw size={16} />
          إعادة ضبط
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Category */}
        <div>
          <label className="mb-2 block text-sm text-text-secondary">
            التصنيف
          </label>

          <select
            value={filters.category}
            onChange={(event) => onFilterChange("category", event.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
          >
            <option value="">كل التصنيفات</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Brand */}
        <div>
          <label className="mb-2 block text-sm text-text-secondary">
            العلامة التجارية
          </label>

          <select
            value={filters.brand}
            onChange={(event) => onFilterChange("brand", event.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
          >
            <option value="">كل العلامات التجارية</option>

            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>

        {/* Stock Status */}
        <div>
          <label className="mb-2 block text-sm text-text-secondary">
            حالة المخزون
          </label>

          <select
            value={filters.stock}
            onChange={(event) => onFilterChange("stock", event.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
          >
            <option value="">كل الحالات</option>
            <option value="available">متوفر</option>
            <option value="low">مخزون منخفض</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default ProductFilters;
