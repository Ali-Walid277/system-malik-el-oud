import { Trash2, Pencil, Eye } from "lucide-react";

import { Table } from "../../../components/ui";
import ProductImage from "./ProductImage";

function ProductsTable({ products, onDelete, onEdit, onView }) {
  const columns = [
    {
      key: "image",
      label: "الصورة",
      render: (row) => (
        <ProductImage image={row.image} alt={row.name} className="h-12 w-12" />
      ),
    },
    {
      key: "name",
      label: "اسم المنتج",
    },
    {
      key: "code",
      label: "كود المنتج",
    },
    {
      key: "category",
      label: "التصنيف",
    },
    {
      key: "brand",
      label: "العلامة التجارية",
    },
    {
      key: "sellingPrice",
      label: "سعر البيع",
      render: (row) => `${row.sellingPrice} ج.م`,
    },
    {
      key: "purchasePrice",
      label: "سعر الشراء",
      render: (row) => `${row.purchasePrice} ج.م`,
    },
    {
      key: "quantity",
      label: "الكمية",
    },
    {
      key: "actions",
      label: "الإجراءات",
      render: (row) => (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onView(row)}
            title="عرض التفاصيل"
            className="rounded-lg p-2 text-text-secondary transition hover:bg-primary/10 hover:text-primary"
          >
            <Eye size={17} />
          </button>

          <button
            type="button"
            onClick={() => onEdit(row)}
            title="تعديل المنتج"
            className="rounded-lg p-2 text-text-secondary transition hover:bg-primary/10 hover:text-primary"
          >
            <Pencil size={17} />
          </button>

          <button
            type="button"
            onClick={() => onDelete(row)}
            title="حذف المنتج"
            className="rounded-lg p-2 text-danger transition hover:bg-danger/10"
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
