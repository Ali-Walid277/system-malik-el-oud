import { Input } from "../../../components/ui";

function ProductForm({ formData, onChange }) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <Input
        label="اسم المنتج"
        name="name"
        placeholder="أدخل اسم المنتج"
        value={formData.name}
        onChange={onChange}
      />

      <Input
        label="كود المنتج"
        name="code"
        placeholder="أدخل كود المنتج"
        value={formData.code}
        onChange={onChange}
      />

      <Input
        label="التصنيف"
        name="category"
        placeholder="أدخل التصنيف"
        value={formData.category}
        onChange={onChange}
      />

      <Input
        label="العلامة التجارية"
        name="brand"
        placeholder="أدخل العلامة التجارية"
        value={formData.brand}
        onChange={onChange}
      />

      <Input
        label="سعر البيع"
        name="sellingPrice"
        type="number"
        placeholder="أدخل سعر البيع"
        value={formData.sellingPrice}
        onChange={onChange}
      />

      <Input
        label="سعر الشراء"
        name="purchasePrice"
        type="number"
        placeholder="أدخل سعر الشراء"
        value={formData.purchasePrice}
        onChange={onChange}
      />

      <Input
        label="الكمية"
        name="quantity"
        type="number"
        placeholder="أدخل الكمية"
        value={formData.quantity}
        onChange={onChange}
      />

      <Input
        label="الحد الأدنى للمخزون"
        name="minStock"
        type="number"
        placeholder="أدخل الحد الأدنى"
        value={formData.minStock}
        onChange={onChange}
      />
    </div>
  );
}

export default ProductForm;
