import { Pencil, Trash2, ImagePlus } from "lucide-react";
import { Table } from "../../../components/ui";

function CompaniesTable({ companies = [], onEdit, onDelete }) {
  const columns = [
    {
      label: "الصورة",
      key: "image",
      render: (row) => (
        // نفس كود الصورة الموجود عندك
        <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg border border-border bg-background">
          {row.image ? (
            <img
              src={row.image}
              alt={row.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <ImagePlus size={20} className="text-text-muted" />
          )}
        </div>
      ),
    },
    {
      label: "اسم الشركة",
      key: "name",
    },
    {
      label: "الإجراءات",
      key: "actions",
      render: (row) => (
        // نفس كود أزرار التعديل والحذف الموجود عندك
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(row)}
            className="rounded-lg p-2 text-text-secondary transition hover:bg-primary/10 hover:text-primary"
            title="تعديل"
          >
            <Pencil size={17} />
          </button>

          <button
            type="button"
            onClick={() => onDelete(row)}
            className="rounded-lg p-2 text-text-secondary transition hover:bg-danger/10 hover:text-danger"
            title="حذف"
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
      data={companies}
      emptyMessage="لا توجد شركات مضافة حتى الآن"
      searchable={true}
    />
  );
}

export default CompaniesTable;
