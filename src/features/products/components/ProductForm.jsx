import { Input } from "../../../components/ui";

function ProductForm({ register, errors }) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <Input
        label="اسم المنتج"
        placeholder="أدخل اسم المنتج"
        error={errors.name?.message}
        {...register("name")}
      />

      <Input
        label="كود المنتج"
        placeholder="أدخل كود المنتج"
        error={errors.code?.message}
        {...register("code")}
      />

      <Input
        label="التصنيف"
        placeholder="أدخل التصنيف"
        error={errors.category?.message}
        {...register("category")}
      />

      <Input
        label="العلامة التجارية"
        placeholder="أدخل العلامة التجارية"
        error={errors.brand?.message}
        {...register("brand")}
      />

      <Input
        label="سعر البيع"
        type="number"
        placeholder="أدخل سعر البيع"
        error={errors.sellingPrice?.message}
        {...register("sellingPrice")}
      />

      <Input
        label="سعر الشراء"
        type="number"
        placeholder="أدخل سعر الشراء"
        error={errors.purchasePrice?.message}
        {...register("purchasePrice")}
      />

      <Input
        label="الكمية"
        type="number"
        placeholder="أدخل الكمية"
        error={errors.quantity?.message}
        {...register("quantity")}
      />

      <Input
        label="الحد الأدنى للمخزون"
        type="number"
        placeholder="أدخل الحد الأدنى"
        error={errors.minStock?.message}
        {...register("minStock")}
      />
    </div>
  );
}

export default ProductForm;
