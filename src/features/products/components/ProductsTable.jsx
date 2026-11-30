import { Trash2, Pencil, Eye } from "lucide-react";
import { Table } from "../../../components/ui";

function ProductsTable({ products, onDelete, onEdit, onView }) {
  const columns = [
    { key: "name", label: "اسم المنتج" },
    { key: "code", label: "كود المنتج" },
    { key: "category", label: "التصنيف" },
    { key: "brand", label: "العلامة التجارية" },
    { key: "sellingPrice", label: "سعر البيع" },
    { key: "purchasePrice", label: "سعر الشراء" },
    { key: "quantity", label: "الكمية" },
    {
      key: "actions",
      label: "الإجراءات",
      render: (row) => (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onView(row)}
            className="rounded-lg p-2 text-info hover:bg-info/10"
            aria-label="عرض تفاصيل المنتج"
          >
            <Eye size={17} />
          </button>

          <button
            type="button"
            onClick={() => onEdit(row)}
            className="rounded-lg p-2 text-primary hover:bg-primary/10"
            aria-label="تعديل المنتج"
          >
            <Pencil size={17} />
          </button>

          <button
            type="button"
            onClick={() => onDelete(row)}
            className="rounded-lg p-2 text-danger hover:bg-danger/10"
            aria-label="حذف المنتج"
          >
            <Trash2 size={17} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      data={products}
      emptyMessage="لا توجد منتجات حاليًا"
      searchable
      searchPlaceholder="ابحث عن منتج..."
    />
  );
}

export default ProductsTable;
