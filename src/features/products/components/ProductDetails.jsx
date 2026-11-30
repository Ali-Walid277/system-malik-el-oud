import { Card, Badge } from "../../../components/ui";

function ProductDetails({ product }) {
  if (!product) return null;

  const details = [
    { label: "اسم المنتج", value: product.name },
    { label: "كود المنتج", value: product.code },
    { label: "التصنيف", value: product.category },
    { label: "العلامة التجارية", value: product.brand },
  ];

  const inventoryDetails = [
    { label: "سعر البيع", value: `${product.sellingPrice} ج.م` },
    { label: "سعر الشراء", value: `${product.purchasePrice} ج.م` },
    { label: "الكمية المتاحة", value: product.quantity },
    { label: "الحد الأدنى للمخزون", value: product.minStock },
  ];

  const isLowStock = product.quantity <= product.minStock;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card title="المعلومات الأساسية">
          <div className="space-y-4">
            {details.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-3 border-b border-border pb-3 last:border-0"
              >
                <span className="text-sm text-text-secondary">
                  {item.label}
                </span>

                <span className="text-sm font-semibold text-text-primary">
                  {item.value || "—"}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="معلومات الأسعار والمخزون">
          <div className="space-y-4">
            {inventoryDetails.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-3 border-b border-border pb-3 last:border-0"
              >
                <span className="text-sm text-text-secondary">
                  {item.label}
                </span>

                <span className="text-sm font-semibold text-text-primary">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="flex items-center justify-between rounded-lg border border-border bg-background p-4">
        <span className="text-sm font-medium text-text-secondary">
          حالة المخزون
        </span>

        <Badge variant={isLowStock ? "danger" : "success"}>
          {isLowStock ? "مخزون منخفض" : "متوفر"}
        </Badge>
      </div>
    </div>
  );
}

export default ProductDetails;
